import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-borrow-book',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './borrow-book.html',
  styleUrl: './borrow-book.css'
})

export class BorrowBookComponent {

  borrowForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.borrowForm = this.fb.group({
      member: ['', Validators.required],
      bookId: ['', Validators.required],
      borrowDate: ['', Validators.required]
    });

  }

  submitForm() {

    if (this.borrowForm.valid) {
      alert("Book Borrowed Successfully");
      this.borrowForm.reset();
    }

  }

}