import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
   authService = inject(AuthService)
  login = new FormGroup({
    email: new FormControl('', {nonNullable:true, validators:[Validators.required, Validators.email]}),
    password:new FormControl('', {nonNullable:true,validators:[Validators.required, Validators.minLength(6)]}),
  })
  loginFunc(){
    if(this.login.valid){
      this.authService.getdata().subscribe((data: any) => {
        const exitingUser = data.find((d: any) => d.email == this.login.value.email && d.password == this.login.value.password)
        if(exitingUser){
          const {username , email , role} = exitingUser;
          localStorage.setItem('login-user', JSON.stringify({username,email,role}))
          localStorage.setItem('issi tarha', 'kuch bhi')
        }else{
         alert('email or password is in correct....')
        }
      })
    }
    console.log(this.login.getRawValue())
  }

}
