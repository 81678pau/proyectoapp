import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class ApiService {
    private baseUrl = 'http://localhost:3000/api';

    constructor(private http: HttpClient) { }

    // Categories
    getCategories(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/categories`);
    }

    createCategory(data: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/categories`, data);
    }

    // Products
    getProducts(): Observable<any[]> {
        return this.http.get<any[]>(`${this.baseUrl}/products`);
    }

    getProduct(id: number): Observable<any> {
        return this.http.get<any>(`${this.baseUrl}/products/${id}`);
    }

    createProduct(data: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/products`, data);
    }

    // Auth (Optional for now but good to have)
    login(credentials: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/auth/login`, credentials);
    }

    register(data: any): Observable<any> {
        return this.http.post(`${this.baseUrl}/auth/register`, data);
    }
}
