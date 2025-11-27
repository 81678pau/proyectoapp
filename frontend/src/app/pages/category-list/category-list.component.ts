import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-category-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './category-list.component.html',
    styleUrl: './category-list.component.css'
})
export class CategoryListComponent implements OnInit {
    categories: any[] = [];

    constructor(private api: ApiService) { }

    ngOnInit(): void {
        this.api.getCategories().subscribe({
            next: (data) => this.categories = data,
            error: (err) => console.error('Error fetching categories', err)
        });
    }
}
