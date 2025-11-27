import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-product-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './product-list.component.html',
    styleUrl: './product-list.component.css'
})
export class ProductListComponent implements OnInit {
    products: any[] = [];

    constructor(private api: ApiService) { }

    ngOnInit(): void {
        this.api.getProducts().subscribe({
            next: (data) => this.products = data,
            error: (err) => console.error('Error fetching products', err)
        });
    }
}
