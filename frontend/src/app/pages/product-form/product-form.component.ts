import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-product-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './product-form.component.html',
    styleUrl: './product-form.component.css'
})
export class ProductFormComponent implements OnInit {
    product = {
        name: '',
        description: '',
        price: 0,
        stock: 0,
        size: '',
        color: '',
        imageUrl: '',
        categoryId: null,
        createdByUserId: 1 // Hardcoded for now
    };
    categories: any[] = [];

    constructor(private api: ApiService, private router: Router) { }

    ngOnInit(): void {
        this.api.getCategories().subscribe(data => this.categories = data);
    }

    onSubmit() {
        this.api.createProduct(this.product).subscribe({
            next: () => {
                alert('Product created successfully!');
                this.router.navigate(['/products']);
            },
            error: (err) => {
                console.error(err);
                alert('Error creating product');
            }
        });
    }
}
