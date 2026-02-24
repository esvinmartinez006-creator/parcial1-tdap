import { Component } from '@angular/core';
import { AuthService } from '../../auth.service';

@Component({
  selector: 'app-login',
  template: `
    <button (click)="login(user.value, pass.value)">Login</button>
  `,
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  constructor(private authService: AuthService) {}

  login(username: string, password: string) {

    if (!username || !password) {
      console.log('Campos requeridos');
      return;
    }

    this.authService.login(username, password)
      .subscribe((res: any) => console.log('Validation', res));
  }

}