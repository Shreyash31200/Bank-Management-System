// navbar.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  template: `
    <nav class="bg-teal-600 p-4">
      <div class="container mx-auto flex justify-between items-center">
        <span class="text-white text-xl font-bold">Banking App</span>
        <ul class="flex space-x-4">
          <li><a routerLink="/dashboard" routerLinkActive="text-teal-200" class="text-white">Dashboard</a></li>
          <li><a routerLink="/credit" routerLinkActive="text-teal-200" class="text-white">Credit</a></li>
          <li><a routerLink="/debit" routerLinkActive="text-teal-200" class="text-white">Debit</a></li>
          <li><a routerLink="/transactions" routerLinkActive="text-teal-200" class="text-white">Transactions</a></li>
          <li><a routerLink="/account-management" routerLinkActive="text-teal-200" class="text-white">Account Management</a></li>
          <li><a (click)="logout()" class="text-white cursor-pointer">Logout</a></li>
        </ul>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(private router: Router) {}

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
