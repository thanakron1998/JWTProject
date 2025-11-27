import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserModel } from '../../models/user.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [RouterModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

export class Login {
    constructor(private authService: AuthService, 
      private router: Router, 
      private cdr: ChangeDetectorRef) 
  {
    
  }

  login(usernameInput: HTMLInputElement, passwordInput: HTMLInputElement) {
    const username = usernameInput.value;
    const password = passwordInput.value;
    const user: UserModel = {
      username: username,
      password: password
    };

    this.authService.login(user).subscribe({
      next: (token) => {
        localStorage.setItem('token', token.token);
        localStorage.setItem('username', username);
        this.router.navigate(['/home'],);
      },
      error: (err) => { 
        console.log(err);
        const msg = err?.error.message;
        this.cdr.detectChanges();
        alert(msg);
      }
    });
  }

}
