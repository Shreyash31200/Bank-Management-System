import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-credit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './credit.component.html',
  styleUrls: ['./credit.component.css']
})
export class CreditComponent implements OnInit {
  creditForm!: FormGroup;
  message = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.creditForm = this.fb.group({
      senderAccountNumber: ['', Validators.required],
      receiverAccountNumber: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      transactionDate: [new Date().toISOString()]
    });

    // Disable the field after form is built
    this.creditForm.get('transactionDate')?.disable();
  }

  onSubmit() {
    if (this.creditForm.valid) {
      const formData = {
        senderAccountNumber: this.creditForm.value.senderAccountNumber,
        receiverAccountNumber: this.creditForm.value.receiverAccountNumber,
        amount: this.creditForm.value.amount,
        transactionDate: new Date().toISOString()
      };

      this.http.post('https://localhost:5205/api/Transaction/credit', formData)
        .subscribe({
          next: () => this.message = 'Credit transaction successful!',
          error: err => this.message = err.error
        });
    }
  }
}
