/*
* File:about.component.ts
* Author: Szücs Gyöngyi
* Copyright: 2026, Szücs Gyöngyi
* Group: SzoftII-E
* Date: 2026-04-10
* Github: https://github.com/gyongyos149/
* Licenc: MIT
*/
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../services/api';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.component.html'
})
export class AboutComponent implements OnInit {
  private api = inject(ApiService);
  products: any[] = []; // Ennek a neve ugyanaz kell legyen, mint a HTML-ben!

  // src/app/about/about.component.ts

ngOnInit() {
  this.api.getProducts().subscribe({
    next: (res: any) => {
      // Itt a trükk: a 'res' helyett a 'res.data'-t adjuk oda!
      this.products = res.data; 
      console.log('Megjöttek a vitaminok:', this.products);
    },
    error: (err) => {
      console.error('Hiba történt:', err);
    }
  });
}
     
}