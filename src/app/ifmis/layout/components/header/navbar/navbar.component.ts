import { AfterViewInit, Component, Input, OnInit } from '@angular/core';
import { menuReinitialization } from 'src/app/ifmis/kt/kt-helpers';
import { FiscalYearView } from 'src/app/common/view/fiscal-year-view';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { AuthService } from 'src/app/modules/auth';
import { environment } from 'src/environments/environment';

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
	applicationName : String = APPLICATION_NAME; 

	constructor(
		private auth: AuthService,
	) { 
	}

	ngAfterViewInit(): void {
		menuReinitialization();
	}

	ngOnInit(): void {
		this.currentPreferenceFY = this.auth.currentFiscalYearValue;
		this.currentPreferenceBA = this.auth.currentBudgetAgencyValue;
	}

}
