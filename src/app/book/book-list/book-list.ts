import { Component, computed, inject, OnInit, signal, Signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Book } from '../../model/book.model';
import { BookService } from '../../services/book';



@Component({
  imports: [RouterLink],
  selector: 'app-book-list',
  styleUrl: './book-list.css',
  templateUrl: './book-list.html',
})
export class BookList implements OnInit{
  bookService = inject(BookService)
  books= signal<Book[]>([])
  ngOnInit(): void {
    this.getBooks()
  }
  getBooks(){
      this.bookService.getBooks().subscribe((data)=>{
        this.books.set(data)
      })
  }
  deleteBook(id:string | number){
    if(confirm('are you sure ')){
      this.bookService.deleteBook(id).subscribe(()=>{
        console.log('book deleted')
        const filterBook = computed(()=> this.books().filter(b => b.id != id))
        this.books.set(filterBook())
      })
    }
  }

}
