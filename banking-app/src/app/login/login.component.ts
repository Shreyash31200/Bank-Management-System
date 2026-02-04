import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';  // Import HttpClient
import { Router } from '@angular/router';  // Import Router

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private http: HttpClient, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      const loginData = this.loginForm.value;
      this.http.post('https://your-backend-url/api/auth/login', loginData)  // URL of your backend API
        .subscribe({
          next: (response: any) => {
            console.log('Login successful', response);
            // Save the token in local storage (for future requests)
            localStorage.setItem('token', response.token);
            // Redirect to dashboard
            this.router.navigate(['/dashboard']);  // Using Angular Router for navigation
          },
          error: (error) => {
            console.error('Login failed', error);
            alert('Invalid username or password');
          }
        });
    }
  }
}
