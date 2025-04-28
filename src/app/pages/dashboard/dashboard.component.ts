import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { AccessTokenResponseDto } from 'src/app/common/dto/access-token-response-dto';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { ModalConfig, ModalComponent, PageLink, PageInfoService } from 'src/app/ifmis/layout';
import { AuthService } from 'src/app/modules/auth';
import { LoaderService } from 'src/app/shared/service/loader.service';
import { ExpropriationService } from '../expropriation/expropriation-services/expropriation.service';
import { GenericDeserializer } from 'src/app/common/utils/generic-deserializer';
import { ExpropriationStatisticsDto } from 'src/app/common/dto/expropriation/expropriation-statistics-dto';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';
import { CurrencyFormatterUtil } from 'src/app/common/utils/currency-formatter-util';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {

  private genericDeserializer: GenericDeserializer = new GenericDeserializer();

  isLoading = true;
  isFetchingValuerPerformanceLoading = true;
  statisticsData: ExpropriationStatisticsDto;
  valuePerfomanceData : any
  userCostCenterView: UserCostCenterView | undefined;

  @ViewChild('alert') alert!: AlertComponent;

  modalConfig: ModalConfig = {
    modalTitle: 'Modal title',
    dismissButtonLabel: 'Submit',
    closeButtonLabel: 'Cancel'
  };
  @ViewChild('modal') private modalComponent: ModalComponent;

  links: Array<PageLink> = [{
        title: 'Dashboard',
        path: '/',
        isActive: true,
      }];

  constructor(
    private http: HttpClient,
    private currencyFormatter: CurrencyFormatterUtil,
    private auth: AuthService,
    private pageInfo: PageInfoService,
    private expropriationService: ExpropriationService,
    private cdr :ChangeDetectorRef
  ) { }

  async openModal() {
    return await this.modalComponent.open();
  }

  chartData = {
    labels: ['Valuer A', 'Valuer B', 'Valuer C'],
    datasets: [
      { data: [5, 10, 8], label: 'Reports Submitted' },
      { data: [3, 7, 5], label: 'Validated Reports' }
    ]
  };

  chartOptions = {
    responsive: true,
    maintainAspectRatio: false
  };

  ngOnInit() {
    this.pageInfo.updateTitle('Dashboard');
    this.pageInfo.updateBreadcrumbs(this.links);

    this.valuePerfomanceData = undefined
    this.userCostCenterView = this.auth.currentBudgetAgencyValue;
    // console.log("check here :: user cost center view:: ", this.userCostCenterView)
    this.fetchStatisticsData();
  }

  fetchStatisticsData() {
    this.isLoading = true;
    if (this.userCostCenterView)
      this.expropriationService.getExpropriationsStatistics(this.userCostCenterView.costCenterCode.toString())
        .subscribe({
          next: (response) => {
            this.statisticsData = this.genericDeserializer.deserializeJson(response.result, ExpropriationStatisticsDto);
            // console.log(this.statisticsData)
            this.isLoading = false;
            this.cdr.detectChanges();
          },
          error: (error) => {
            this.callNotificationAlert("danger", this.extractText(error.error));
            this.isLoading = false;
            this.cdr.detectChanges();
          },
        });
  }

  callNotificationAlert(alertType: string, alertMessage: string): void {
    setTimeout(() => {
      this.alert.alertType = alertType;
      this.alert.message = alertMessage;
      this.alert.show();
    });
  }

  extractText(obj: any): string {
    var textArray: string[] = [];

    for (var key in obj) {
      if (typeof obj[key] === 'string') {
        textArray.push(obj[key]);
      } else if (typeof obj[key] === 'object') {
        textArray = textArray.concat(this.extractText(obj[key]));
      }
    }
    var uniqueTextArray = Array.from(new Set(textArray));
    var text = uniqueTextArray.join('\n');
    return text;
  }

  currencyConverterRWF(amount: string | null | undefined | Number): string | null {
    return this.currencyFormatter.formatToUi(Number(amount));
  }
}
