import { animate, state, style, transition, trigger } from '@angular/animations';
import { ChangeDetectorRef, Component, Input, OnInit } from '@angular/core';

/**
 * The Class AlertComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0 })),
      transition(':enter', [
        animate('300ms ease-in', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms ease-out', style({ opacity: 0 }))
      ])
    ])
  ]
})
export class AlertComponent implements OnInit {

  @Input() alertType: string = 'success'; // default to success
  @Input() message: string = '';
  visible: boolean = false;

  constructor(private cdr: ChangeDetectorRef) {}

  ngOnInit() {}

  show() {
    this.visible = true;
    this.cdr.detectChanges(); // Trigger change detection
    setTimeout(() => this.close(), 10000); // Auto-close after 5 seconds
  }

  close() {
    this.visible = false;
    this.cdr.detectChanges(); // Trigger change detection
  }
}
