import { LoginComponent } from './app/login/login.component';
// main.ts
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter, RouterModule } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';

import { AppComponent } from './app/app.component';

import { RegisterComponent } from './app/register/register.component';
import { DashboardComponent } from './app/dashboard/dashboard.component';
import { CreditComponent } from './app/credit/credit.component';
import { DebitComponent } from './app/debit/debit.component';
import { TransactionListComponent } from './app/transaction-list/transaction-list.component';
import { AccountManagementComponent } from './app/account-management/account-management.component';

// Define routes directly within the bootstrap method
const routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'credit', component: CreditComponent },
  { path: 'debit', component: DebitComponent },
  { path: 'transactions', component: TransactionListComponent },
  { path: 'account-management', component: AccountManagementComponent },
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    HttpClientModule
  ]
});
