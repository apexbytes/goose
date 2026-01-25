import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IVehicle } from '@app/core/models/vehicle.interface';

@Component({
  selector: 'app-vehicle-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './vehicle-form.component.html',
  styleUrl: './vehicle-form.component.css',
})
export class VehicleFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<VehicleFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { vehicle?: IVehicle }
  ) {
    this.form = this.fb.group({
      title: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      year: [new Date().getFullYear(), [Validators.required, Validators.min(1900)]],
      mileage: [0, [Validators.required, Validators.min(0)]],
      transmission: ['AUTOMATIC', Validators.required],
      fuelType: ['PETROL', Validators.required],
      status: ['FOR_SALE', Validators.required],
      location: ['', Validators.required],
      description: [''],
      featured: [false]
    });
  }

  ngOnInit(): void {
    if (this.data.vehicle) {
      this.isEditMode = true;
      this.form.patchValue(this.data.vehicle);
    }
  }

  onSubmit(): void {
    if (this.form.valid) {
      this.dialogRef.close(this.form.value);
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}