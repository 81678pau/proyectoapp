import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../../services/api.service';

@Component({
    selector: 'app-category-form',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './category-form.component.html',
    styleUrl: './category-form.component.css'
})
export class CategoryFormComponent {
    category = {
        name: '',
        description: '',
        imageUrl: ''
    };

    constructor(private api: ApiService, private router: Router) { }

    onSubmit() {
        this.api.createCategory(this.category).subscribe({
            next: () => {
                alert('Category created successfully!');
                this.router.navigate(['/categories']);
            },
            error: (err) => {
                console.error(err);
                alert('Error creating category');
            }
        });
    }
}
