import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  template: `
    <h1>Login</h1>
    <input placeholder="Usuario" #user>
    <input type="password" placeholder="Password" #pass>
    <button (click)="login(user.value, pass.value)">Login</button>
  `,
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  constructor(private authService: AuthService) {}

  login(username: string, password: string) {
    this.authService.login(username, password)
      .subscribe((res: any) => console.log('UI', res));
  }

}