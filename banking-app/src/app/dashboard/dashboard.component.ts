import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  balance: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.http.get<any>('https://localhost:5205/api/Account/balance').subscribe({
      next: (res) => {
        this.balance = res.balance;
      },
      error: (err) => {
        console.error('Failed to fetch balance', err);
      }
    });
  }
}
