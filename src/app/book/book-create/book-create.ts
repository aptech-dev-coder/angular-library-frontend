import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormControl, FormControlName, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router } from '@angular/router';
import { Book } from '../../model/book.model';
import { BookService } from '../../services/book';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-book-create',
  styleUrl: './book-create.css',
  templateUrl: './book-create.html',
})
export class BookCreate {
  nav = inject(Router)
  bookService = inject(BookService)
  bookForm = new FormGroup({
    name: new FormControl('', { nonNullable: true }),
    price: new FormControl(0, { nonNullable: true }),
    quantity: new FormControl(0, { nonNullable: true }),
    author: new FormControl('', { nonNullable: true }),
    image: new FormControl('', { nonNullable: true })
  })

  addNewBook() {
    const book: Book = this.bookForm.getRawValue() // book form say data aya. check karna hai interface say match kar raha haiz
    this.bookService.createBook(book).subscribe(()=>{
      alert('data added moving to book list page.')
      this.nav.navigate(['/book-list'])
    })


  }
}
