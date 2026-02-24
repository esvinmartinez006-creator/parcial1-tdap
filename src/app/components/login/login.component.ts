import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  styleUrls: ['./login.component.scss'],
  template: `
    <button (click)="login()">Login</button>
  `
})
export class LoginComponent {

  constructor(private authService: AuthService) {}

  login() {
    this.authService.login('admin', '1234')
      .subscribe((response: any) => {
        if (response.success) {
          console.log('Login correcto');
        }
      });
  }

}