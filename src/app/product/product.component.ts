
/*
* File: product.component.ts
* Author: Szücs Gyöngyi
* Copyright: 2026, Szücs Gyöngyi
* Group: SzoftII-E
* Date: 2026-04-10
* Github: https://github.com/gyongyos149/
* Licenc: MIT
*/
import { Component, inject } from '@angular/core';
import { ProductsService } from '../shared/products.service';

@Component({
  selector: 'app-products',
  imports: [],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {

  productsService=inject(ProductsService)

  products:any

  ngOnInit() {
    this.getProducts()
  }

  getProducts() {
    this.productsService.getProducts().subscribe({
      next: (result:any) => {
        console.log(result.data)
        this.products=result.data
      },
      error: () => {
        console.log('hiba')
      }
    })
  }

}