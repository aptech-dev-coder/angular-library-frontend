// Angular ke core se Component, inject (dependency injection ke liye), aur signal (reactive state ke liye) import kar rahe hain
import { Component, inject, signal } from '@angular/core';

// ActivatedRoute (URL se parameters lene ke liye) aur Router (dusre page par navigate karne ke liye) import kar rahe hain
import { ActivatedRoute, Router } from '@angular/router';

// Apni custom BookService import kar rahe hain jo backend/API se data layegi aur update karegi
import { BookService } from '../../services/book';

// Book ka model/interface import kar rahe hain (halanke is file mein abhi direct use nahi hua, 'any' use hua hai)
import { Book } from '../../model/book.model';

// Reactive forms banane aur control karne ke liye FormControl, FormGroup, aur ReactiveFormsModule import kar rahe hain
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

// @Component decorator jo batata hai ke yeh class ek Angular component hai
@Component({
  // Is component mein ReactiveFormsModule use hoga taake HTML mein [formGroup] kaam kare
  imports: [ReactiveFormsModule],
  // Is component ka HTML tag naam (selector)
  selector: 'app-update-book',
  // Is component ki CSS file ka path
  styleUrl: './update-book.css',
  // Is component ki HTML file ka path
  templateUrl: './update-book.html',
})
export class UpdateBook {
  // ActivatedRoute ko inject kar rahe hain taake current URL mein se book ki 'id' nikal sakein
  router = inject(ActivatedRoute);

  // Router ko inject kar rahe hain taake book update hone ke baad user ko wapas list page par bhej sakein
  nav = inject(Router);

  // Ek signal bana rahe hain jo book ki ID ko store karega, shuru mein iski value empty string '' hai
  bookId = signal<string>('');

  // FormGroup bana rahe hain jo HTML form ke saare input fields ko ek saath manage karega
  bookForm = new FormGroup({
    // Book ka naam: default empty string aur nonNullable: true ka matlab hai ke reset hone par bhi null nahi hoga
    name: new FormControl('', { nonNullable: true }),
    // Book ki price: default value 0 hai aur yeh number hi rahega
    price: new FormControl(0, { nonNullable: true }),
    // Book ki quantity: default value 0 hai
    quantity: new FormControl(0, { nonNullable: true }),
    // Author ka naam: default empty string hai
    author: new FormControl('', { nonNullable: true }),
    // Book ki image ka URL/path: default empty string hai
    image: new FormControl('', { nonNullable: true })
  });

  // BookService ko inject kar rahe hain taake iske methods (getBook, updateBook) use kar sakein
  bookService = inject(BookService);

  // Yeh function tab chalega jab user form submit karega (Update button dabayega)
  updateBook() {
    // Form ke saare fields ki current values ko ek object ki shakal mein nikal rahe hain
    const book = this.bookForm.getRawValue();

    // Service ke updateBook method ko call kar rahe hain, jisme book ki ID aur naya data bhej rahe hain
    // .subscribe() isliye lagaya hai kyunki API call asynchronous hoti hai, jab response aayega tab andar ka code chalega
    this.bookService.updateBook(this.bookId(), book).subscribe(() => {
      // Data update hone par screen par alert message dikhayega
      alert('data is updated');
      // User ko wapas '/book-list' wale page par redirect (navigate) kar dega
      this.nav.navigate(['/book-list']);
    });
  }

  // Constructor tab chalta hai jab yeh component screen par load/create hota hai
  constructor() {
    // Current route (URL) ke snapshot se 'id' parameter nikal kar bookId signal mein set kar rahe hain
    // Agar URL mein 'id' nahi mili to 'no id provided' set ho jayega (?? nullish coalescing operator hai)
    this.bookId.set(this.router.snapshot.paramMap.get('id') ?? 'no id provided');

    // Service ke getBook method ko bookId de kar us book ka purana data backend se mangwa rahe hain
    this.bookService.getBook(this.bookId()).subscribe((data: any) => {
      // Jab purana data aa jaye, to patchValue() ke zariye us data ko form ke inputs mein automatically bhar (fill) rahe hain
      this.bookForm.patchValue(data);
    });
  }
}