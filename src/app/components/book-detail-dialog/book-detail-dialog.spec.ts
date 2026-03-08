import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookDetailDialog } from './book-detail-dialog';

describe('BookDetailDialog', () => {
  let component: BookDetailDialog;
  let fixture: ComponentFixture<BookDetailDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookDetailDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(BookDetailDialog);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
