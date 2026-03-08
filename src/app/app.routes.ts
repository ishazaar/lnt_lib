import { Routes } from '@angular/router';
import { BookListComponent } from './components/book-list/book-list';
import { BookDetailDialogComponent } from './components/book-detail/book-detail';
import { BorrowBookComponent } from './components/borrow-book/borrow-book';
import { ReturnBookComponent } from './components/return-book/return-book';
import { HomeComponent } from './components/home/home';

export const routes: Routes = [

  { path: '', redirectTo: 'books', pathMatch: 'full' },

  { path: 'books', component: BookListComponent },

  { path: 'book/:id', component: BookDetailDialogComponent },

  { path: 'borrow', component: BorrowBookComponent },

  { path: 'return', component: ReturnBookComponent },
  
  { path:'', component:HomeComponent }


];
