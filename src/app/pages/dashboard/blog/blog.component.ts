import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IBlog } from '@app/core/models/blog.interface';
import { MatDialog } from '@angular/material/dialog';
import { BlogFormComponent } from '@app/pages/dashboard/forms/blog-form/blog-form.component';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './blog.component.html',
  styleUrl: './blog.component.css',
})
export class BlogComponent {
  private readonly dialog = inject(MatDialog);

  blogs: (IBlog & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      title: 'Getting Started with Angular',
      slug: 'getting-started-angular',
      content: 'Content here...',
      status: 'PUBLISHED',
      featured: true,
      viewsCount: 150,
      commentsCount: 5,
      authorId: '1',
      author: { username: 'johndoe' },
      createdAt: '2023-06-01T10:00:00Z',
      updatedAt: '2023-06-01T10:00:00Z'
    },
    {
      id: '2',
      title: 'TypeScript Best Practices',
      slug: 'typescript-best-practices',
      content: 'Content here...',
      status: 'DRAFT',
      featured: false,
      viewsCount: 0,
      commentsCount: 0,
      authorId: '2',
      author: { username: 'sarahsmith' },
      createdAt: '2023-06-05T14:00:00Z',
      updatedAt: '2023-06-05T14:00:00Z'
    },
    {
      id: '3',
      title: 'State Management with NgRx',
      slug: 'state-management-ngrx',
      content: 'Content here...',
      status: 'PUBLISHED',
      featured: true,
      viewsCount: 300,
      commentsCount: 12,
      authorId: '1',
      author: { username: 'johndoe' },
      createdAt: '2023-06-10T09:00:00Z',
      updatedAt: '2023-06-10T09:00:00Z'
    }
  ];

  toggleMenu(blog: any, event: Event) {
    event.stopPropagation();
    const wasOpen = blog.isMenuOpen;
    this.blogs.forEach(b => b.isMenuOpen = false);
    blog.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.blogs.forEach(b => b.isMenuOpen = false);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(BlogFormComponent, {
      data: { blog: undefined },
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

  protected onEdit(blog: IBlog): void {
    const dialogRef = this.dialog.open(BlogFormComponent, {
      data: { blog },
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

  protected onDelete(blog: IBlog): void {
    // Implement delete logic or open delete dialog
  }
}
