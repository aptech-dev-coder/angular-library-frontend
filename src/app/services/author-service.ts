import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Author } from '../model/book.model';

@Service()
export class AuthorService {
    http = inject(HttpClient);
    apiUrl: string = "http://localhost:3000/Authors";

    getAuthors() {
        return this.http.get<Author[]>(this.apiUrl)
    }
    getAuthor(id: string | number) {
        return this.http.get<Author>(this.apiUrl + "/" + id)
    }
    createAuthor(Author: Author) {
        return this.http.post(this.apiUrl, Author)
    }
    deleteAuthor(id: string | number) {
        return this.http.delete(`${this.apiUrl}/${id}`)
    }
    updateAuthor(id: string | number, Author: Author) {
        const apiurl = `${this.apiUrl}/${id}`;
        return this.http.put(apiurl, Author)
    }
}
