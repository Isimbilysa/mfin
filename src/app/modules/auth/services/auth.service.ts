import { Injectable, OnDestroy } from '@angular/core';
import { Observable, BehaviorSubject, of, Subscription } from 'rxjs';
import { map, catchError, switchMap, finalize } from 'rxjs/operators';
import { AuthHTTPService } from './auth-http';
import { environment } from 'src/environments/environment';
import { Router } from '@angular/router';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { Response } from 'src/app/common/utils/response';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { UserPrincipalDto } from 'src/app/common/dto/user-principal-dto';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { VerificationCodeDto } from 'src/app/common/dto/verification-code-dto';
import { ServiceDto } from 'src/app/common/dto/service-dto';
import { PrincipalService } from 'src/app/pages/profile/services/principal.service';
import { SystemService } from 'src/app/ifmis/layout/components/services/system.service';
import { UserPreferenceService } from 'src/app/ifmis/layout/components/services/user-preference.service';
import { UserPreferenceDto } from 'src/app/common/dto/user-preference-dto';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { FiscalYearView } from 'src/app/common/view/fiscal-year-view';
import { PasswordResetDto } from 'src/app/common/dto/password-reset-dto';
import {GenerateOtpDto} from "../../../common/dto/generate-otp-dto";
import { PasswordRecoveryTriggerDto } from 'src/app/common/dto/password-recovery-trigger-dto';
import { ResetPasswordDto } from 'src/app/common/dto/reset-password-dto';
import { EmployeeDto } from 'src/app/common/dto/employee-dto';

export type UserType = UserPrincipalDto | undefined;

@Injectable({
  providedIn: 'root',
})
export class AuthService implements OnDestroy {
  // private fields
  private unsubscribe: Subscription[] = [];
  private authLocalStorageToken = `${environment.appVersion}-${environment.USERDATA_KEY}`;
  private genericDeserializer: GenericDeserializer = new GenericDeserializer();
  userPreferences: UserPreferenceDto[] = [];

  // public fields
  currentUser$: Observable<UserType>;

  currentObservableAccessDto$: Observable<AccessTokenResponseDto | undefined>;
  currentUserAccessToken: BehaviorSubject<AccessTokenResponseDto | undefined>;

  currentObservableBudgetAgencyDto$: Observable<UserCostCenterView | undefined>;
  currentBudgetAgency: BehaviorSubject<UserCostCenterView | undefined>;

  currentObservableUserBudgetAgencyDtos$: Observable<UserCostCenterView[] | undefined>;
  currentUserBudgetAgencies: BehaviorSubject<UserCostCenterView[] | undefined>;

  currentObservableFiscalYearDto$: Observable<FiscalYearView | undefined>;
  currentFiscalYear: BehaviorSubject<FiscalYearView | undefined>;

  currentObservableActiveFiscalYearDtos$: Observable<FiscalYearView[] | undefined>;
  currentActiveFiscalYear: BehaviorSubject<FiscalYearView[] | undefined>;

  isLoading$: Observable<boolean>;
  currentUserSubject: BehaviorSubject<UserType>;
  isLoadingSubject: BehaviorSubject<boolean>;
  userPrincipal: BehaviorSubject<UserPrincipalDto>;

  userPreferenceSubject : BehaviorSubject<UserPreferenceDto[] | undefined>;


  get currentUserValue(): UserType {
    return this.currentUserSubject.value;
  }

  set currentUserValue(user: UserType) {
    this.currentUserSubject.next(user);
  }

  get currentUserAccessTokenValue(): AccessTokenResponseDto | undefined {
    return this.currentUserAccessToken.value;
  }

  set currentUserAccessTokenValue(accessToken: AccessTokenResponseDto) {
    this.currentUserAccessToken.next(accessToken);
  }

  get currentBudgetAgencyValue(): UserCostCenterView | undefined {
    return this.currentBudgetAgency.value;
  }

  set currentBudgetAgencyValue(costCenter: UserCostCenterView) {
    this.currentBudgetAgency.next(costCenter);
  }

  get currentUserBudgetAgenciesValue(): UserCostCenterView[] | undefined {
    return this.currentUserBudgetAgencies.value;
  }

  set currentUserBudgetAgenciesValue(costCenter: UserCostCenterView[]) {
    this.currentUserBudgetAgencies.next(costCenter);
  }

  get currentFiscalYearValue(): FiscalYearView | undefined {
    return this.currentFiscalYear.value;
  }

  set currentFiscalYearValue(fiscalYear: FiscalYearView) {
    this.currentFiscalYear.next(fiscalYear);
  }

  get currentActiveFiscalYearValue(): FiscalYearView[] | undefined {
    return this.currentActiveFiscalYear.value;
  }

  set currentActiveFiscalYearValue(fiscalYear: FiscalYearView[]) {
    this.currentActiveFiscalYear.next(fiscalYear);
  }

  get currentUserPreferenceSubjectValue(): UserPreferenceDto[] | undefined {
    return this.userPreferenceSubject.value;
  }

  set currentUserPreferenceSubjectValue(preferences: UserPreferenceDto[]) {
    this.userPreferenceSubject.next(preferences);
  }

  constructor(
    private authHttpService: AuthHTTPService,
    private router: Router,
    private systemService: SystemService,
    private userPreferenceService: UserPreferenceService,
    private principalService : PrincipalService
  ) {
    this.isLoadingSubject = new BehaviorSubject<boolean>(false);
    this.currentUserSubject = new BehaviorSubject<UserType>(undefined);
    this.currentUserAccessToken = new BehaviorSubject<AccessTokenResponseDto | undefined>(undefined);
    this.currentFiscalYear = new BehaviorSubject<FiscalYearView | undefined>(undefined);
    this.currentBudgetAgency = new BehaviorSubject<UserCostCenterView | undefined>(undefined);
    this.currentActiveFiscalYear = new BehaviorSubject<FiscalYearView[] | undefined>(undefined);
    this.currentUserBudgetAgencies = new BehaviorSubject<UserCostCenterView[] | undefined>(undefined);
    this.userPreferenceSubject= new BehaviorSubject<UserPreferenceDto[] | undefined>(undefined);

    this.currentUser$ = this.currentUserSubject.asObservable();
    this.currentObservableAccessDto$ = this.currentUserAccessToken.asObservable();
    this.currentObservableBudgetAgencyDto$ = this.currentBudgetAgency.asObservable();
    this.currentObservableFiscalYearDto$ = this.currentFiscalYear.asObservable();
    this.currentObservableUserBudgetAgencyDtos$ = this.currentUserBudgetAgencies.asObservable();
    this.currentObservableActiveFiscalYearDtos$ = this.currentActiveFiscalYear.asObservable();
    this.isLoading$ = this.isLoadingSubject.asObservable();
    const subscr = this.getUserByToken().subscribe();
    this.unsubscribe.push(subscr);
  }

  login(username: string, password: string): Observable< AccessTokenResponseDto  | undefined> {
    this.isLoadingSubject.next(true);

    return this.authHttpService.login(username, password).pipe(
      map((auth: Response) => {
        // Deserialize the response into an AccessTokenResponseDto
        const accessTokenResponseDto = this.genericDeserializer.deserializeJson<AccessTokenResponseDto>(
          auth.result,
          AccessTokenResponseDto
        );
        // console.log("Phase 1:1:", accessTokenResponseDto.accessToken);
        return accessTokenResponseDto;
      }),
      // switchMap((accessTokenResponseDto) =>
      //   this.authHttpService.getPrincipalDto(username, accessTokenResponseDto.accessToken.toString()).pipe(
      //     map((principalDto) => ({
      //       dto: principalDto,
      //       token: accessTokenResponseDto,
      //     }))
      //   )
      // ),
      catchError((err) => {
        console.error('Error during login:', err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  checkUsernameExist(username: string): Observable<PrincipalDto | undefined> {
    this.isLoadingSubject.next(true);

    return this.authHttpService.checkUsernameExit(username).pipe(
      map((auth: PrincipalDto) => {
        // console.log("Phase 1:1:", accessTokenResponseDto.accessToken);
        return auth;
      }),
      catchError((err) => {
        console.error('Error during login:', err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }


  logout() {
    localStorage.removeItem(this.authLocalStorageToken);
    this.router.navigate(['/auth/login'], {
      queryParams: {},
    });
  }

  generateOtp(dto:GenerateOtpDto, token: string) {
    this.authHttpService.generateOtp(dto, token).subscribe()
  }

  triggerPasswordRecovery(dto:PasswordRecoveryTriggerDto): Observable<Response| undefined> {
    this.isLoadingSubject.next(true);
    return this.authHttpService.triggerPasswordRecovery(dto).pipe(
      map((response: Response) => {
        return response;
      }),
      catchError((err) => {
        console.error('Error during password recovery:', err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  recoverPasswordRecovery(dto: ResetPasswordDto, token: string|undefined): Observable<Response| undefined> {
    this.isLoadingSubject.next(true);
    return this.authHttpService.recoverPasswordRecovery(dto, token).pipe(
      map((response: Response) => {
        return response;
      }),
      catchError((err) => {
        console.error('Error during password recovery:', err);
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  getAndSendOtpViaEmail(principal: PrincipalDto, token: string) {
    this.authHttpService.generateVerificationCodeWithEmail(principal, token).subscribe();
  }

  getAndSendOtpViaSms(principal: PrincipalDto, token: string) {
    this.authHttpService.generateVerificationCodeWithSMS(principal, token).subscribe()
  }

  submitVerificationCode(verificationDto: VerificationCodeDto, accessToken: AccessTokenResponseDto): Observable<UserType> {
    return this.authHttpService.submitVerificationCode(verificationDto, accessToken.accessToken.toString()).pipe(
      map((resp: Response) => {
        const result = this.setAuthFromLocalStorage(resp.result);
        return result;
      }),
      switchMap(() => this.getUserByToken()),
      catchError((err) => {
        return of(undefined);
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }

  getUserByToken(): Observable<UserType> {
    const auth = this.getAuthFromLocalStorage();

    if (!auth || !auth.accessToken) {
      return of(undefined);
    }

    this.isLoadingSubject.next(true);

    return this.authHttpService.getUserByToken(auth.accessToken).pipe(
      switchMap((user: UserPrincipalDto) => {
        if (user) {
          this.currentUserSubject.next(user);
          this.currentUserAccessToken.next(auth);

          this.getAllActiveFiscalYear().subscribe();
          this.getAllCostCenterByUserId(user.username).subscribe();

          return this.findUserPreference(user).pipe(
            map(() => user)
          );

        } else {
          this.logout();
          return of(undefined);
        }
      }),
      finalize(() => this.isLoadingSubject.next(false))
    );
  }



  getPrincipalUserById(username: string): Observable<PrincipalDto | undefined> {
    const auth = this.getAuthFromLocalStorage();

    if (!auth || !auth.accessToken) {
      return of(undefined);
    }
    return this.authHttpService.getPrincipalDto(username, auth.accessToken.toString()).pipe(
      map((user: PrincipalDto) => {
        if (user)
          return user
        else
          return undefined
      })
    );
  }

  forgotPassword(email: string): Observable<boolean> {
    this.isLoadingSubject.next(true);
    return this.authHttpService
      .forgotPassword(email)
      .pipe(finalize(() => this.isLoadingSubject.next(false)));
  }

  // private methods
  private setAuthFromLocalStorage(auth: AccessTokenResponseDto): boolean {
    // store auth authToken/refreshToken/epiresIn in local storage to keep user logged in between page refreshes
    if (auth && auth.accessToken) {
      localStorage.setItem(this.authLocalStorageToken, JSON.stringify(auth));
      // this.currentUserAccessToken.next(auth)
      // console.log("Here is  value: ", this.currentUserAccessTokenValue)

      return true;
    }
    return false;
  }

  setPrincipalFromLocalStorage(principal: PrincipalDto) {
    localStorage.setItem("currentPrincipal", JSON.stringify(principal));
  }

  getPrincipalFromLocalStorage(): PrincipalDto | undefined {
    try {
      const lsValue = localStorage.getItem("currentPrincipal");
      console.log(lsValue,"LSVALUE");
      if (!lsValue) {
        return undefined;
      }
      const principalData = JSON.parse(lsValue);
      return this.genericDeserializer.deserializeJson(principalData, PrincipalDto);
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  private getAuthFromLocalStorage(): AccessTokenResponseDto | undefined {
    try {
      const lsValue = localStorage.getItem(this.authLocalStorageToken);
      if (!lsValue) {
        return undefined;
      }

      const authData = JSON.parse(lsValue);
      // this.currentUserAccessToken.next(authData)
      // console.log(authData)
      return authData;
    } catch (error) {
      console.error(error);
      return undefined;
    }
  }

  private findUserPreference(userType: UserType): Observable<UserPreferenceDto[] | undefined> {
    const auth = this.getAuthFromLocalStorage();
    if (!auth || !auth.accessToken || !userType) {
      return of(undefined);
    }

    return this.findService(environment.backendApplicationService, auth).pipe(
      switchMap((serviceDto: ServiceDto) => {
        return this.getPrincipalUserById(userType.username.toString()).pipe(
          switchMap((principal: PrincipalDto | undefined) => {
            if (!principal) {
              return of(undefined);
            }
            return this.userPreferenceService.findByPrincipalAndService(principal, serviceDto, auth.accessToken.toString());
          }),
          map((response: Response | undefined) => {
            if (!response) {
              this.currentFiscalYear.next(undefined);
              this.currentBudgetAgency.next(undefined);
              return undefined;
            }

            this.userPreferences = this.genericDeserializer.deserializeJsonArray(response.result, UserPreferenceDto);

            if (this.userPreferences.length > 0) {
              this.userPreferenceSubject.next(this.userPreferences);
              this.updatePreferences(this.userPreferences);
            } else {
              this.currentFiscalYear.next(undefined);
              this.currentBudgetAgency.next(undefined);
            }

            return this.userPreferences;
          })
        );
      }),
      catchError((error) => {
        console.error('Error in findUserPreference:', error);
        return of(undefined);
      })
    );
  }

  private updatePreferences(preferences: UserPreferenceDto[]): void {
    const matchingFYPreference = preferences.find(data => data.key === 'Fiscal Year');
    const matchingBAPreference = preferences.find(data => data.key === 'Budget Agency');

    if (matchingFYPreference && matchingFYPreference.id) {
      const fiscalYearDto: FiscalYearView = {
        id: matchingFYPreference.id,
        name: matchingFYPreference.value,
        startDate: new Date(),
        endDate: new Date(),
        description: '',
        type: ''
      };
      this.currentFiscalYear.next(fiscalYearDto);
    }

    if (matchingBAPreference && matchingBAPreference.id) {
      const budgetAgencyDto: UserCostCenterView = {
        id: matchingBAPreference.id,
        costCenterCode: matchingBAPreference.value.substring(0, matchingBAPreference.value.indexOf('-')),
        userId: matchingBAPreference.principal.userId,
        email: matchingBAPreference.principal.emailAddress,
        costCenter: matchingBAPreference.value.substring(matchingBAPreference.value.indexOf('-') + 1),
      };
      this.currentBudgetAgency.next(budgetAgencyDto);
    }
  }



  private findService(servicePropertyName: string, auth: AccessTokenResponseDto): Observable<ServiceDto> {
    if (auth && auth.accessToken) {
      return this.systemService
        .getServiceByName(servicePropertyName, auth.accessToken.toString())
        .pipe(
          map((resp: Response) => this.genericDeserializer.deserializeJson(resp.result, ServiceDto))
        );
    } else {
      throw new Error('Access token is missing');
    }
  }

  getAllActiveFiscalYear(): Observable<FiscalYearView[] | undefined> {
    const auth = this.getAuthFromLocalStorage();

    if (!auth || !auth.accessToken) {
      return of(undefined);
    }

    return this.principalService.getAllActiveFiscalYears(auth.accessToken.toString()).pipe(
      map((response: Response | undefined) => {
        if (!response || !response.result) {
          return undefined;
        }
        const fiscalYears = this.genericDeserializer.deserializeJsonArray(response.result, FiscalYearView);
        this.currentActiveFiscalYear.next(fiscalYears)
        return fiscalYears;
      }),
      catchError((error) => {
        console.error('Error fetching fiscal years:', error);
        return of(undefined);
      })
    );
  }

  getAllCostCenterByUserId(userId: String): Observable<UserCostCenterView[] | undefined> {
    const auth = this.getAuthFromLocalStorage();

    if (!auth || !auth.accessToken) {
      return of(undefined);
    }

    return this.principalService.getCostCentersByUsedId(userId , auth.accessToken.toString()).pipe(
      map((response: Response | undefined) => {
        if (!response || !response.result) {
          return undefined;
        }
        const budgetAgencies = this.genericDeserializer.deserializeJsonArray(response.result, UserCostCenterView);
        this.currentUserBudgetAgencies.next(budgetAgencies);
        return budgetAgencies;
      }),
      catchError((error) => {
        console.error('Error fetching cost centers years:', error);
        return of(undefined);
      })
    );
  }

  createUserPreference(preference : UserPreferenceDto) : Observable<Response| undefined>{
    const auth = this.getAuthFromLocalStorage();
    if (!auth || !auth.accessToken) {
      return of(undefined);
    }
    return this.userPreferenceService.createUserPreference(preference , auth.accessToken.toString());
  }

  updateUserPreference(preference : UserPreferenceDto) : Observable<Response| undefined>{
    const auth = this.getAuthFromLocalStorage();
    if (!auth || !auth.accessToken) {
      return of(undefined);
    }
    return this.userPreferenceService.updateUserPreference(preference , auth.accessToken.toString());
  }

  recoverUserPassword(passwordReset : PasswordResetDto) : Observable <Response | undefined > {
    const auth = this.getAuthFromLocalStorage();
    if (!auth || !auth.accessToken) {
      return of(undefined);
    }
    return this.authHttpService.recoverUserPassword(passwordReset , auth.accessToken.toString());
  }

  getPrincipalFromLdap(username: string): Observable<EmployeeDto | undefined> {

    return this.authHttpService.getPrincipalFromLdap(username).pipe(
      map(response => {
        if (response && response.result) {
          return this.genericDeserializer.deserializeJson(response.result, EmployeeDto);
        } else {
          return undefined;
        }
      }),
      catchError(error => {
        console.error('Error fetching Information:', error);
        return of(undefined);
      })
    )
  }

  createPrincipal(principal: PrincipalDto): Observable<Response | undefined> {
    return this.authHttpService.createPrincipalFromLdpView(principal).pipe(
      map((response: Response | undefined) => {
        if (response && response.result) {
          return response;
        } else {
          return undefined;
        }
      }),
      catchError((error) => {
        console.error('Error creating principal:', error);
        return of(undefined);
      })
    );
  }

  ngOnDestroy() {
    this.unsubscribe.forEach((sb) => sb.unsubscribe());
  }
}
