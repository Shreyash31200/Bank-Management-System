import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';

  // Define the LoginResponse interface here
  interface LoginResponse {
    token: string;  // Assuming the backend response has a 'token' property
  }
  
@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private baseUrl = 'http://localhost:5205/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

   // Login method
   login(username: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.baseUrl}/login`, { username, password });
  }

  // Register method
  register(username: string, password: string) {
    return this.http.post(`${this.baseUrl}/register`, { username, password });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  saveToken(token: string) {
    localStorage.setItem('authToken', token);  // Save token to localStorage or sessionStorage
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

}
