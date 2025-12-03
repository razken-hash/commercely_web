import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.html',
})
export class Auth {
  isSignup = false;

  loginEmail: string = '';
  loginPassword: string = '';

  signupName: string = '';
  signupAge: number = 0;
  signupEmail: string = '';
  signupPassword: string = '';

  constructor(private authService: AuthService, private router: Router) { }

  login() {
    this.authService.login(this.loginEmail, this.loginPassword).subscribe({
      next: user => {
        console.log('User logged in:', user);
        this.router.navigate(['/products']);
      },
      error: err => {
        console.error('Login error:', err);
      }
    });
  }

  signup() {
    if (!this.signupName || !this.signupEmail || !this.signupPassword) {
      alert('Fill all fields');
      return;
    }

    this.authService.signup(this.signupName, this.signupAge, this.signupEmail, this.signupPassword).subscribe({
      next: user => {
        console.log('User Registered in:', user);
        this.router.navigate(['/products']);
      },
      error: err => {
        alert('Email already exists');
      }
    });
  }
}
