import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../services/auth.service';


/**
 * The Class LogoutComponent.
 * 
 * @author Jeremie Ukundwa Tuyisenge
 * @version 1.0
 */

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.scss'],
})
export class LogoutComponent implements OnInit {
  constructor(private authService: AuthService) {
    this.authService.logout();
  }

  ngOnInit(): void {}
}
