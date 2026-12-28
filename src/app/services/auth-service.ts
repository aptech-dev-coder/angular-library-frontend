import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import {  RegisterModel } from '../model/book.model';
import { switchMap } from 'rxjs';

@Service()
export class AuthService {
    http = inject(HttpClient)
    apiUrl = 'http://localhost:3000/users'
    getdata(){
        return this.http.get<RegisterModel[]>(this.apiUrl)
    }
    registerUser(user : RegisterModel){
        return this.http.post<RegisterModel>(this.apiUrl, user)
    }


}
