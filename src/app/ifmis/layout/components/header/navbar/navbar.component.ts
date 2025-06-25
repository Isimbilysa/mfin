import { AfterViewInit, ChangeDetectorRef, Component, Input, OnInit, ViewChild } from '@angular/core';
import { menuReinitialization } from 'src/app/ifmis/kt/kt-helpers';
import { FiscalYearView } from 'src/app/common/view/fiscal-year-view';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { AuthService, UserType } from 'src/app/modules/auth';
import { environment } from 'src/environments/environment';
import { PrincipalDto } from 'src/app/common/dto/principal-dto';
import { IMAGE_URL_PREFIX } from 'src/app/common/utils/constants';
import { take } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';

const APPLICATION_NAME = `${environment.applicationName}`;
@Component({
	selector: 'app-navbar',
	templateUrl: './navbar.component.html',
	styleUrls: ['./navbar.component.scss'],
})
export class NavbarComponent implements OnInit, AfterViewInit {
	@Input() appHeaderDefaulMenuDisplay: boolean;
	@Input() isRtl: boolean;

	itemClass: string = 'ms-1 ms-lg-3';
	btnClass: string = 'btn btn-icon btn-custom btn-icon-muted btn-active-light btn-active-color-primary w-35px h-35px w-md-40px h-md-40px';
	userAvatarClass: string = 'symbol-35px symbol-md-40px';
	userAvatarImageClass: string = 'rounded-circle';
	btnIconClass: string = 'fs-2 fs-md-1';

	currentPreferenceFY: FiscalYearView | undefined;
	currentPreferenceBA: UserCostCenterView | undefined;
	applicationName: String = APPLICATION_NAME;

	userType: UserType;
	currentUser: PrincipalDto = new PrincipalDto();

	imageSrc: string = './assets/media/avatars/blank.png';

	isLoading: boolean = false;

	@ViewChild('alert') alert!: AlertComponent;

	constructor(
		private auth: AuthService, private cdr: ChangeDetectorRef
	) {
	}

	ngAfterViewInit(): void {
		menuReinitialization();
	}

	ngOnInit(): void {
		this.currentPreferenceFY = this.auth.currentFiscalYearValue;
		this.currentPreferenceBA = this.auth.currentBudgetAgencyValue;

		this.loadUserProfileInfo();
	}
	callNotificationAlert(alertType: string, alertMessage: string): void {
		setTimeout(() => {
			this.alert.alertType = alertType;
			this.alert.message = alertMessage;
			this.alert.show();
		});
	}
	loadUserProfileInfo(): void {
		this.userType = this.auth.currentUserValue;
		this.isLoading = true;
		if (this.userType) {
			this.auth.getPrincipalUserById(this.userType.username.toString()).pipe(take(1))
				.subscribe({
					next: (resp) => {
						this.loadUserImage(resp!.userImage);
						this.currentUser = resp!;
					},
					complete: () => {
						this.isLoading = false;
						this.cdr.detectChanges();
					},
					error: (error: HttpErrorResponse) => {
						this.isLoading = false;
						this.cdr.detectChanges();
					}
				});


		}
	}
	loadUserImage(userImage: String): void {
		if (userImage) {
			this.imageSrc = IMAGE_URL_PREFIX + userImage;
		}
	}
}
