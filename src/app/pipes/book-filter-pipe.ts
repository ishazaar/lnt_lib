import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'bookFilter',
  standalone: true
})

export class BookFilterPipe implements PipeTransform {

  transform(books: any[], searchText: string): any[] {

    if (!books || !searchText) {
      return books;
    }

    return books.filter(book =>
      book.title.toLowerCase().includes(searchText.toLowerCase())
    );

  }

}