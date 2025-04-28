import { Component, Input } from '@angular/core';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
})
export class FooterComponent {
  @Input() appFooterContainerCSSClass: string = '';
  serviceName : string | undefined = `${environment.applicationName}`

  currentDateStr: string = new Date().getFullYear().toString();
  version: string = '1.0';
  constructor() {}
}
