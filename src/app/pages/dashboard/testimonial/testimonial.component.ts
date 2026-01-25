import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ITestimonial } from '@app/core/models/testimonial.interface';
import { MatDialog } from '@angular/material/dialog';
import { TestimonialFormComponent } from '@app/pages/dashboard/forms/testimonial-form/testimonial-form.component';

@Component({
  selector: 'app-testimonial',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonial.component.html',
  styleUrl: './testimonial.component.css',
})
export class TestimonialComponent {
  private readonly dialog = inject(MatDialog);

  testimonials: (ITestimonial & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      name: 'John Doe',
      userId: '1',
      message: 'Great service! Highly recommended.',
      rating: 5,
      status: 'PUBLISHED',
      createdAt: '2023-04-10T00:00:00Z',
      updatedAt: '2023-04-10T00:00:00Z'
    },
    {
      id: '2',
      name: 'Jane Smith',
      userId: '2',
      message: 'Good experience, but could be faster.',
      rating: 4,
      status: 'PENDING',
      createdAt: '2023-04-12T00:00:00Z',
      updatedAt: '2023-04-12T00:00:00Z'
    },
    {
      id: '3',
      name: 'Bob Johnson',
      userId: '3',
      message: 'Not satisfied with the support.',
      rating: 2,
      status: 'REJECTED',
      createdAt: '2023-04-15T00:00:00Z',
      updatedAt: '2023-04-15T00:00:00Z'
    }
  ];

  toggleMenu(testimonial: any, event: Event) {
    event.stopPropagation();
    const wasOpen = testimonial.isMenuOpen;
    this.testimonials.forEach(t => t.isMenuOpen = false);
    testimonial.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.testimonials.forEach(t => t.isMenuOpen = false);
  }

  getStars(rating: number): number[] {
    return Array(rating).fill(0);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(TestimonialFormComponent, {
      data: { testimonial: undefined },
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

  protected onEdit(testimonial: ITestimonial): void {
    const dialogRef = this.dialog.open(TestimonialFormComponent, {
      data: { testimonial },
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

  protected onDelete(testimonial: ITestimonial): void {
    // Implement delete logic
  }
}
