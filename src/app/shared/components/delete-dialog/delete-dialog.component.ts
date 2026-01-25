import {Component, inject, signal} from '@angular/core';
import {DeleteDialogData} from '@app/core/models/delete.interface';
import {MAT_DIALOG_DATA, MatDialogRef} from '@angular/material/dialog';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-delete-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-dialog.component.html',
  styleUrl: './delete-dialog.component.css',
})
export class DeleteDialogComponent {
  readonly dialogRef = inject(MatDialogRef<DeleteDialogComponent>);
  readonly data = inject<DeleteDialogData>(MAT_DIALOG_DATA);

  isLoading = signal(false);

  confirmDelete() {
    if (this.isLoading()) return;

    this.isLoading.set(true);

    // Execute the passed deletion logic
    this.data.deleteFn().subscribe({
      next: () => {
        this.dialogRef.close(true);
      },
      error: (err) => {
        console.error('Delete failed', err);
        this.isLoading.set(false);
      }
    });
  }

  close() {
    if (!this.isLoading()) {
      this.dialogRef.close(false);
    }
  }

}
