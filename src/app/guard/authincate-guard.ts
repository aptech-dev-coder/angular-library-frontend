import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authincateGuard: CanActivateFn = (route, state) => {
  const router = inject(Router)
  let user : any = localStorage.getItem('login-user')
  if(!user){
      return router.navigate(['/login'])
  }
  user = JSON.parse(user)
  if(user.role != 'admin'){
    return router.navigate(['/'])
  }
  return true;
};
