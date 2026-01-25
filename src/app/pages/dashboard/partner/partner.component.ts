import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IPartner } from '@app/core/models/partner.interface';
import { MatDialog } from '@angular/material/dialog';
import { PartnerFormComponent } from '@app/pages/dashboard/forms/partner-form/partner-form.component';

@Component({
  selector: 'app-partner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partner.component.html',
  styleUrl: './partner.component.css',
})
export class PartnerComponent {
  private readonly dialog = inject(MatDialog);

  partners: (IPartner & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      name: 'Acme Corp',
      description: 'Leading provider of widgets',
      partnershipLevel: 'PREMIUM',
      status: 'ACTIVE',
      createdAt: '2023-01-01T00:00:00Z',
      updatedAt: '2023-01-01T00:00:00Z'
    },
    {
      id: '2',
      name: 'Global Tech',
      description: 'Global technology solutions',
      partnershipLevel: 'STANDARD',
      status: 'ACTIVE',
      createdAt: '2023-02-15T00:00:00Z',
      updatedAt: '2023-02-15T00:00:00Z'
    },
    {
      id: '3',
      name: 'Startup Inc',
      description: 'Innovative startup incubator',
      partnershipLevel: 'BASIC',
      status: 'INACTIVE',
      createdAt: '2023-03-20T00:00:00Z',
      updatedAt: '2023-03-20T00:00:00Z'
    }
  ];

  toggleMenu(partner: any, event: Event) {
    event.stopPropagation();
    const wasOpen = partner.isMenuOpen;
    this.partners.forEach(p => p.isMenuOpen = false);
    partner.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.partners.forEach(p => p.isMenuOpen = false);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(PartnerFormComponent, {
      data: { partner: undefined },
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

  protected onEdit(partner: IPartner): void {
    const dialogRef = this.dialog.open(PartnerFormComponent, {
      data: { partner },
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

  protected onDelete(partner: IPartner): void {
    // Implement delete logic
  }
}
