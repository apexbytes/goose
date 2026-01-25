import {Component, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { IVehicle } from '@app/core/models/vehicle.interface';
import {MatDialog} from '@angular/material/dialog';
import {FormBuilder} from '@angular/forms';
import {VehicleFormComponent} from '@app/pages/dashboard/forms/vehicle-form/vehicle-form.component';
import {DeleteDialogComponent} from '@app/shared/components/delete-dialog/delete-dialog.component';
import {DeleteDialogData} from '@app/core/models/delete.interface';

@Component({
  selector: 'app-vehicle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vehicle.component.html',
  styleUrl: './vehicle.component.css',
})
export class VehicleComponent {
  private readonly dialog = inject(MatDialog);
  private readonly fb = inject(FormBuilder);


  vehicles: (IVehicle & { isMenuOpen?: boolean })[] = [
    {
      id: '1',
      title: '2023 Toyota Camry',
      slug: '2023-toyota-camry',
      description: 'Reliable sedan with great fuel economy',
      images: [],
      price: 28000,
      makeId: '1',
      modelId: '1',
      transmission: 'AUTOMATIC',
      fuelType: 'PETROL',
      year: 2023,
      mileage: 15000,
      location: 'Epworth, Harare',
      status: 'FOR_SALE',
      featured: true,
      postedBy: '1',
      createdAt: '2023-05-01T00:00:00Z',
      updatedAt: '2023-05-01T00:00:00Z',
      categoryId: '1'
    },
    {
      id: '2',
      title: '2021 Honda Civic',
      slug: '2021-honda-civic',
      description: 'Sporty compact car',
      images: [],
      price: 22000,
      makeId: '2',
      modelId: '2',
      transmission: 'CVT',
      fuelType: 'PETROL',
      year: 2021,
      mileage: 30000,
      location: 'Winston, Marondera',
      status: 'SOLD',
      featured: false,
      postedBy: '2',
      createdAt: '2023-05-05T00:00:00Z',
      updatedAt: '2023-05-05T00:00:00Z',
      categoryId: '1'
    },
    {
      id: '3',
      title: '2022 Ford F-150',
      slug: '2022-ford-f150',
      description: 'Powerful pickup truck',
      images: [],
      price: 45000,
      makeId: '3',
      modelId: '3',
      transmission: 'AUTOMATIC',
      fuelType: 'DIESEL',
      year: 2022,
      mileage: 20000,
      location: 'Zimre Park, Harare',
      status: 'FOR_SALE',
      featured: true,
      postedBy: '1',
      createdAt: '2023-05-10T00:00:00Z',
      updatedAt: '2023-05-10T00:00:00Z',
      categoryId: '2'
    }
  ];

  toggleMenu(vehicle: any, event: Event) {
    event.stopPropagation();
    const wasOpen = vehicle.isMenuOpen;
    this.vehicles.forEach(v => v.isMenuOpen = false);
    vehicle.isMenuOpen = !wasOpen;
  }

  closeAllMenus() {
    this.vehicles.forEach(v => v.isMenuOpen = false);
  }

  protected onCreate(): void {
    const dialogRef = this.dialog.open(VehicleFormComponent, {
      data: { vehicle: undefined },
      disableClose: true,
      maxWidth: '1440px',
      maxHeight: '85vh',
      width: '90%',
      panelClass: 'full-screen-modal',
    });

    dialogRef.afterClosed().subscribe(result => {

    });
  }

  protected onEdit(vehicle: IVehicle): void {
    const dialogRef = this.dialog.open(VehicleFormComponent, {
      data: { vehicle },
      disableClose: true,
      maxWidth: '1440px',
      maxHeight: '85vh',
      width: '90%',
      panelClass: 'full-screen-modal',
    });

    dialogRef.afterClosed().subscribe(result => {

    });
  }

  protected onDelete(vehicle: IVehicle): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        entityName: 'Vehicle',
        title: 'Delete Vehicle Listing?',
        message: `Are you sure you want to delete "${vehicle.title}"? Since you are an admin, you can choose to perform a permanent delete or a soft delete (via status update). By default, this performs a standard delete.`,
        deleteFn: () => {}
      } as DeleteDialogData,
      disableClose: true,
      maxWidth: '500px',
      width: '90%',
    });

    dialogRef.afterClosed().subscribe(result => {

    });
  }
}
