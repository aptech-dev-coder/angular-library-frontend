import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth-service';
import { RegisterModel, Role } from '../../model/book.model';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  authService = inject(AuthService)
  register = new FormGroup({
    username: new FormControl('',{nonNullable:true, validators:[Validators.required, Validators.minLength(3)]}),
    email: new FormControl('', {nonNullable:true, validators:[Validators.required, Validators.email]}),
    password:new FormControl('', {nonNullable:true,validators:[Validators.required, Validators.minLength(6)]}),
    role: new FormControl<Role>('user', {nonNullable:true})
  })
  registerFunc(){
    if(this.register.valid){
      this.authService.getdata().subscribe((data: any) => {
        const exsitingMail = data.find((d: any) => d.email == this.register.value.email)
        if(exsitingMail){
          return alert('email already exist');
        }else{
          const User : RegisterModel  = this.register.getRawValue()
          this.authService.registerUser(User).subscribe(()=>{
            console.log('user register successfully..')
          })
        }
      })
    }
    console.log(this.register.getRawValue())
  }


}
