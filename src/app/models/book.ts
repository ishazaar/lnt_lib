import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BookService {

  api = "http://localhost:3000/books";

  constructor(private http: HttpClient) {}

  // get all books
  getBooks(): Observable<any[]> {
    return this.http.get<any[]>(this.api);
  }

  // get one book
  getBook(id: number): Observable<any> {
    return this.http.get<any>(`${this.api}/${id}`);
  }

  // borrow book
  borrowBook(book: any) {

    book.available = false;
    book.borrowDate = new Date();

    return this.http.put(`${this.api}/${book.id}`, book);

  }

  // return book
  returnBook(book: any) {

    book.available = true;
    book.borrowDate = null;

    return this.http.put(`${this.api}/${book.id}`, book);

  }

}