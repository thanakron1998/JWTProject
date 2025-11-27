import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserModel } from '../../models/user.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-register',
  imports: [RouterModule, RouterModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {

  constructor(private authService: AuthService, 
    private router: Router, 
    private cdr: ChangeDetectorRef) 
  {
    
  }

  register(usernameInput: HTMLInputElement, passwordInput: HTMLInputElement, password2Input: HTMLInputElement) 
  {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();
    const password2 = password2Input.value.trim();

    if (password != password2) {
      const msg = "Password mismatch!";
      alert(msg);
      return;
    }

    const user: UserModel = {
      username: username,
      password: password
    };

    this.authService.register(user).subscribe({
      next: () => {
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.log('Error!');
        const msg = err?.error.message;
        this.cdr.detectChanges();
        alert(msg);
      }
    });
  }

}
