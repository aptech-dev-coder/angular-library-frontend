import { Component, signal } from '@angular/core';
import { Book } from '../model/book.model';


// type isAllowed = true | false;




// type cricketer = { name: string , age: number, country : string}

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
   bookShopName : string = "Book ki dukan"; // interpolation // field
    books = signal<Book[]>([])
}
