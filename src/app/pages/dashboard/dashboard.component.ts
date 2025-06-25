import { Component, OnInit, ViewChild } from '@angular/core';
import { BreadCrumbItem } from '@ifmis/ifmis-libs';
import { UserCostCenterView } from 'src/app/common/view/user-cost-center-view';
import { ModalConfig, ModalComponent } from 'src/app/ifmis/layout';
import { AlertComponent } from 'src/app/shared/components/alert/alert.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  isLoading = true;
  isFetchingValuerPerformanceLoading = true;
  valuePerfomanceData: any
  userCostCenterView: UserCostCenterView | undefined;

  @ViewChild('alert') alert!: AlertComponent;

  modalConfig: ModalConfig = {
    modalTitle: 'Modal title',
    dismissButtonLabel: 'Submit',
    closeButtonLabel: 'Cancel'
  };
  @ViewChild('modal') private modalComponent: ModalComponent;


  constructor() { }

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

  /**
   * The breadcrumb
   */
  breadcrumb: Array<BreadCrumbItem> = [
    { label: 'Dashboard', url: '/' },
    { label: 'Stock Management Service' },
  ];

  ngOnInit() {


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
}
