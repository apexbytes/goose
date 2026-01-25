import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Role } from '@app/core/models/user.interface';

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css',
})
export class RolesComponent {
  roles: (Role & { isMenuOpen?: boolean })[] = [
    {
      id: 1,
      name: 'SUPERADMIN',
      description: 'Full access to all system features',
      type: 'SYSTEM',
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z'
    },
    {
      id: 2,
      name: 'ADMIN',
      description: 'Access to dashboard and user management',
      type: 'SYSTEM',
      createdAt: '2023-01-02T00:00:00Z',
      updatedAt: '2023-01-02T00:00:00Z'
    },
    {
      id: 3,
      name: 'MODERATOR',
      description: 'Can manage content and comments',
      type: 'CUSTOM',
      createdAt: '2023-01-05T00:00:00Z',
      updatedAt: '2023-01-05T00:00:00Z'
    },
    {
      id: 4,
      name: 'SUBSCRIBER',
      description: 'Standard user access',
      type: 'SYSTEM',
      createdAt: '2023-01-10T00:00:00Z',
      updatedAt: '2023-01-10T00:00:00Z'
    },
    {
      id: 5,
      name: 'SUPPORT',
      description: 'Access to support tickets and user inquiries',
      type: 'CUSTOM',
      createdAt: '2023-02-15T00:00:00Z',
      updatedAt: '2023-02-15T00:00:00Z'
    }
  ];

  toggleMenu(role: any, event: Event) {
    event.stopPropagation();
    const wasOpen = role.isMenuOpen;
    this.roles.forEach(r => r.isMenuOpen = false);
    role.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.roles.forEach(r => r.isMenuOpen = false);
  }
}