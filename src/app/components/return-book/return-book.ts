import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,FormGroup,Validators,ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { BookService } from '../../services/book';
import { FormsModule } from '@angular/forms';

@Component({
selector:'app-return-book',
standalone:true,
imports:[
CommonModule,
FormsModule,
MatCardModule,
MatFormFieldModule,
MatInputModule,
MatButtonModule
]
,templateUrl:'./return-book.html',
styleUrl:'./return-book.css'
})

export class ReturnBookComponent{
  

email:string='';
phone:string='';
bookId:number=0;





returnForm:FormGroup;

constructor(private fb:FormBuilder,private bookService:BookService){

this.returnForm=this.fb.group({
bookId:['',Validators.required]
});

}

submitForm(){

let id=this.returnForm.value.bookId;

this.bookService.getBook(id).subscribe((book:any)=>{

if(book.available){

alert("Book already returned");
return;

}

let borrowDate=new Date(book.borrowDate);
let today=new Date();

let diff=today.getTime()-borrowDate.getTime();

let days=Math.floor(diff/(1000*60*60*24));

let fine=0;

if(days>30){
fine=(days-30)*5;
}

this.bookService.returnBook(book).subscribe(()=>{

if(fine>0){
alert("Returned late. Fine ₹"+fine);
}else{
alert("Book returned successfully");
}

});

});

}

}