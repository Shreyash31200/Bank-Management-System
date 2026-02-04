import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-debit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './debit.component.html',
  styleUrls: ['./debit.component.css']
})
export class DebitComponent {
  debitForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.debitForm = this.fb.group({
      senderAccount: ['', Validators.required],
      receiverAccount: ['', Validators.required],
      amount: ['', [Validators.required, Validators.min(1)]],
      date: [new Date().toISOString(), Validators.required]
    });
  }

  onSubmit() {
    if (this.debitForm.valid) {
      console.log('Debit transaction submitted:', this.debitForm.value);
      // Add API logic here later
    }
  }
}
