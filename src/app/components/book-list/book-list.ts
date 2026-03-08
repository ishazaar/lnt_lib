import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';

import { BookService } from '../../services/book';

@Component({
selector:'app-book-list',
standalone:true,

imports:[
CommonModule,
FormsModule,
MatCardModule
],

templateUrl:'./book-list.html',
styleUrl:'./book-list.css'
})

export class BookListComponent implements OnInit{

books:any[]=[];
filteredBooks:any[]=[];

searchText:string='';
genreFilter:string='';

totalBooks:number=0;
availableBooks:number=0;
borrowedBooks:number=0;

constructor(private bookService:BookService){}

ngOnInit(){

this.bookService.getBooks().subscribe(data=>{

this.books=data;
this.filteredBooks=data;

this.updateStats();

});

}

updateStats(){

this.totalBooks=this.books.length;

this.availableBooks=this.books.filter(
(b:any)=>b.available
).length;

this.borrowedBooks=this.books.filter(
(b:any)=>!b.available
).length;

}

filterBooks(){

this.filteredBooks=this.books.filter((book:any)=>{

const matchSearch =
book.title.toLowerCase().includes(this.searchText.toLowerCase());

const matchGenre =
this.genreFilter==='' || book.genre===this.genreFilter;

return matchSearch && matchGenre;

});

}

}