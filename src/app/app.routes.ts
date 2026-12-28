import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Service } from './service/service';
import { NotFound } from './not-found/not-found';
import { BookList } from './book/book-list/book-list';
import { BookCreate } from './book/book-create/book-create';
import { UpdateBook } from './book/update-book/update-book';
import { BookDetail } from './book/book-detail/book-detail';
import { Register } from './auth/register/register';
import { Login } from './auth/login/login';
import { authincateGuard } from './guard/authincate-guard';

export const routes: Routes = [
    {path: '' , component:Home},
    {path:'about', component : About},
    {path:'contact', component:Contact},
    {path:'service', component:Service},
    {path:'book-list', component:BookList},
    {path:'register', component:Register},
    {path:'login', component:Login},    
    {path:'book-create',component:BookCreate, canActivate:[authincateGuard]},
    {path:'updateBook/:id', component:UpdateBook},
    {path:'detail/:id', component:BookDetail},
    {path:'**', component:NotFound },
];
