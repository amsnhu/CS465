import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html'
})
export class LoginComponent {
  // model bound to the form
  credentials = {
    email: '',
    password: ''
  };

  constructor(private http: HttpClient, private router: Router) {}

  // Called from the template: <form #f="ngForm" (ngSubmit)="login(f)">
  login(form?: NgForm): void {
    if (form && !form.valid) {
      alert('Please fill the form correctly.');
      return;
    }

    const payload = {
      email: this.credentials.email,
      password: this.credentials.password
    };

    // POST to your auth endpoint (adjust URL if your auth route differs)
    this.http.post<{ token?: string; user?: { email: string; name: string } }>('/api/auth/login', payload).subscribe({
      next: (res) => {
        if (res && res.token) {
          // Store token under required key
          localStorage.setItem('travlr-token', res.token);

          // Optionally store user info (safe for demo)
          if (res.user) {
            localStorage.setItem('travlr-user', JSON.stringify(res.user));
          }

          // navigate to root (protected route)
          this.router.navigate(['/']);
        } else {
          alert('Login failed: invalid response from server.');
        }
      },
      error: (err) => {
        console.error('Login error', err);
        if (err?.status === 401) {
          alert('Invalid credentials.');
        } else {
          alert('Login failed. Check console for details.');
        }
      }
    });
  }
}
