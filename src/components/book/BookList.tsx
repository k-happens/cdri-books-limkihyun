import type { KakaoBook } from '../../types/book'
import BookRow from './BookRow'

interface BookListProps {
  books: KakaoBook[]
}

/** 도서 결과 리스트. */
function BookList({ books }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <li key={book.isbn || book.url}>
          <BookRow book={book} />
        </li>
      ))}
    </ul>
  )
}

export default BookList
