/*
* File:login.component.ts
* Author: Szücs Gyöngyi
* Copyright: 2026, Szücs Gyöngyi
* Group: SzoftII-E
* Date: 2026-04-01
* Github: https://github.com/gyongyos149/
* Licenc: MIT
*/

import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth'; 

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  auth = inject(AuthService)
  builder=inject(FormBuilder)
  router=inject(Router)

  loginForm=this.builder.group({
    name: [''],
    password: ['']
  })

  login() {
    this.auth.login(this.loginForm.value).subscribe({
      next: (result:any) => {
        localStorage.setItem('token', result.accessToken)
        this.auth.loginSuccess()
        this.router.navigate(['/city'])
      },
      error: () => {
        console.log('hiba')
      }
    })

    console.log(this.loginForm.value);
    console.log('Belépés...')
  }


}