import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  constructor(private authService: AuthService,
      private router: Router, 
      private cdr: ChangeDetectorRef) 
  {
    
  }

  username: string = '';

  ngOnInit(): void {
    const storedUsername = localStorage.getItem('username');
    const token = localStorage.getItem('token');

    if (storedUsername) {
      this.username = storedUsername;
    }

    if (!token) {
      alert('Not Authenticated!')
      this.redirectToLogin();
      return;
    }

    this.authService.validateToken().subscribe({
      next: () => {
      },
      error: (err) => {
        const msg = err?.error;
        alert(msg);
        this.redirectToLogin();
      }
    });
  }

  private redirectToLogin() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.router.navigate(['/']);
  }
}
