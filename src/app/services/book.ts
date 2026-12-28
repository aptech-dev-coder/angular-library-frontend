import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Book } from '../model/book.model';

@Service()
export class BookService {
    http = inject(HttpClient);
    apiUrl: string = "http://localhost:3000/books";

    getBooks() {
        return this.http.get<Book[]>(this.apiUrl)
    }
    getBook(id: string | number) {
        return this.http.get<Book>(this.apiUrl + "/" + id)
    }
    createBook(book: Book) {
        return this.http.post(this.apiUrl, book)
    }
    deleteBook(id: string | number) {
        return this.http.delete(`${this.apiUrl}/${id}`)
    }
    updateBook(id: string | number, book: Book) {
        const apiurl = `${this.apiUrl}/${id}`;
        return this.http.put(apiurl, book)
    }
}
