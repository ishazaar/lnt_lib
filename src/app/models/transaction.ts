export interface Transaction {
  id: number;
  bookId: number;
  memberId: number;
  borrowDate: Date;
  returnDate?: Date;
}