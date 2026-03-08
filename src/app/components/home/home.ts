import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookService } from '../../services/book';
import { FormsModule } from '@angular/forms';

@Component({
selector: 'app-home',
standalone: true,
imports: [CommonModule,FormsModule],
templateUrl: './home.html',
styleUrl: './home.css'
})

export class HomeComponent implements OnInit {

books:any[]=[];
filteredBooks:any[]=[];
searchText='';

constructor(private bookService:BookService){}

ngOnInit(){

this.bookService.getBooks().subscribe(data=>{

this.books=data;
this.filteredBooks=data;

});

}

searchBooks(){

this.filteredBooks=this.books.filter(b=>
b.title.toLowerCase().includes(this.searchText.toLowerCase())
);

}

}