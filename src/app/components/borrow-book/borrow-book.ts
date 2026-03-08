import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import {
FormBuilder,
FormGroup,
Validators,
ReactiveFormsModule
} from '@angular/forms';

import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

import { BookService } from '../../services/book';

@Component({
selector:'app-borrow-book',
standalone:true,

imports:[
CommonModule,
ReactiveFormsModule,
MatCardModule,
MatFormFieldModule,
MatInputModule,
MatButtonModule
],

templateUrl:'./borrow-book.html',
styleUrl:'./borrow-book.css'
})

export class BorrowBookComponent {

borrowForm: FormGroup;

constructor(
private fb: FormBuilder,
private bookService: BookService
){

this.borrowForm=this.fb.group({

bookId:['',Validators.required],

email:['',[
Validators.required,
Validators.email
]],

phone:['',[
Validators.required,
Validators.pattern('^[0-9]{10}$')
]]

});

}

submitForm(){

if(this.borrowForm.invalid){
return;
}

let id=this.borrowForm.value.bookId;

alert("Borrow request submitted for book ID: "+id);

}

}