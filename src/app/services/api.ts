

import { inject, Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  // Az iskolai backend általában a 8000-es porton fut
  private url = 'http://localhost:8000/api/products';

  getProducts() {
    return this.http.get<any[]>(this.url);
  }
}