import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '@app/core/models/user.interface';
import { MatDialog } from '@angular/material/dialog';
import { UserFormComponent } from '@app/pages/dashboard/forms/user-form/user-form.component';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css',
})
export class UsersComponent {
  private readonly dialog = inject(MatDialog);

  users: (User & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      username: 'johndoe',
      mobileNumber: '+1 234 567 8900',
      status: 'ACTIVE',
      isOnline: true,
      mfaEnabled: true,
      emailVerified: true,
      createdAt: '2023-01-15T10:00:00Z',
      updatedAt: '2023-01-15T10:00:00Z',
      roles: [{ id: 1, name: 'ADMIN' }]
    },
    {
      id: '2',
      firstName: 'Sarah',
      lastName: 'Smith',
      email: 'sarah.smith@example.com',
      username: 'sarahsmith',
      mobileNumber: '+1 345 678 9012',
      status: 'INACTIVE',
      isOnline: false,
      mfaEnabled: false,
      emailVerified: false,
      createdAt: '2023-02-20T14:30:00Z',
      updatedAt: '2023-02-20T14:30:00Z',
      roles: [{ id: 2, name: 'SUBSCRIBER' }]
    },
    {
      id: '3',
      firstName: 'Michael',
      lastName: 'Johnson',
      email: 'michael.j@example.com',
      username: 'mjohnson',
      mobileNumber: '+1 456 789 0123',
      status: 'ACTIVE',
      isOnline: true,
      mfaEnabled: true,
      emailVerified: true,
      createdAt: '2023-03-10T09:15:00Z',
      updatedAt: '2023-03-10T09:15:00Z',
      roles: [{ id: 3, name: 'MODERATOR' }]
    },
    {
      id: '4',
      firstName: 'Emily',
      lastName: 'Brown',
      email: 'emily.brown@example.com',
      username: 'ebrown',
      mobileNumber: '+1 567 890 1234',
      status: 'BLOCKED',
      isOnline: false,
      mfaEnabled: false,
      emailVerified: true,
      createdAt: '2023-04-05T11:45:00Z',
      updatedAt: '2023-04-05T11:45:00Z',
      roles: [{ id: 2, name: 'SUBSCRIBER' }]
    },
    {
      id: '5',
      firstName: 'Robert',
      lastName: 'Davis',
      email: 'robert.davis@example.com',
      username: 'rdavis',
      mobileNumber: '+1 678 901 2345',
      status: 'ACTIVE',
      isOnline: true,
      mfaEnabled: true,
      emailVerified: true,
      createdAt: '2023-05-12T16:20:00Z',
      updatedAt: '2023-05-12T16:20:00Z',
      roles: [{ id: 1, name: 'ADMIN' }]
    }
  ];

  toggleMenu(user: any, event: Event) {
    event.stopPropagation();
    const wasOpen = user.isMenuOpen;
    // Close all other menus
    this.users.forEach(u => u.isMenuOpen = false);
    // Toggle current menu
    user.isMenuOpen = !wasOpen;
  }

  // Close menus when clicking outside (handled by a document click listener ideally, 
  // but for now relying on the stopPropagation in toggleMenu and this simple logic)
  closeAllMenus() {
    this.users.forEach(u => u.isMenuOpen = false);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      data: { user: undefined },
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

  protected onEdit(user: User): void {
    const dialogRef = this.dialog.open(UserFormComponent, {
      data: { user },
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

  protected onDelete(user: User): void {
    // Implement delete logic
  }
}
