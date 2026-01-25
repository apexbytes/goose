import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ICategory } from '@app/core/models/category.interface';
import { MatDialog } from '@angular/material/dialog';
import { CategoryFormComponent } from '@app/pages/dashboard/forms/category-form/category-form.component';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css',
})
export class CategoriesComponent {
  private readonly dialog = inject(MatDialog);

  categories: (ICategory & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      name: 'Technology',
      slug: 'technology',
      description: 'All about tech news and reviews',
      parentId: null,
      createdAt: '2023-01-10T08:00:00Z',
      updatedAt: '2023-01-10T08:00:00Z'
    },
    {
      id: '2',
      name: 'Software',
      slug: 'software',
      description: 'Software development, apps, and tools',
      parentId: '1',
      createdAt: '2023-01-12T09:30:00Z',
      updatedAt: '2023-01-12T09:30:00Z'
    },
    {
      id: '3',
      name: 'Hardware',
      slug: 'hardware',
      description: 'Gadgets, components, and devices',
      parentId: '1',
      createdAt: '2023-01-15T11:20:00Z',
      updatedAt: '2023-01-15T11:20:00Z'
    },
    {
      id: '4',
      name: 'Lifestyle',
      slug: 'lifestyle',
      description: 'Health, travel, and daily living',
      parentId: null,
      createdAt: '2023-02-01T10:00:00Z',
      updatedAt: '2023-02-01T10:00:00Z'
    },
    {
      id: '5',
      name: 'Travel',
      slug: 'travel',
      description: 'Destinations and travel tips',
      parentId: '4',
      createdAt: '2023-02-05T14:15:00Z',
      updatedAt: '2023-02-05T14:15:00Z'
    }
  ];

  toggleMenu(category: any, event: Event) {
    event.stopPropagation();
    const wasOpen = category.isMenuOpen;
    this.categories.forEach(c => c.isMenuOpen = false);
    category.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.categories.forEach(c => c.isMenuOpen = false);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(CategoryFormComponent, {
      data: { category: undefined },
      disableClose: true,
      maxWidth: '1440px',
      maxHeight: '85vh',
      width: '90%',
      panelClass: 'full-screen-modal',
    });

    dialogRef.afterClosed().subscribe(result => {
      // Handle result
    });
  }

  protected onEdit(category: ICategory): void {
    const dialogRef = this.dialog.open(CategoryFormComponent, {
      data: { category },
      disableClose: true,
      maxWidth: '1440px',
      maxHeight: '85vh',
      width: '90%',
      panelClass: 'full-screen-modal',
    });

    dialogRef.afterClosed().subscribe(result => {
      // Handle result
    });
  }

  protected onDelete(category: ICategory): void {
    // Implement delete logic
  }
}
