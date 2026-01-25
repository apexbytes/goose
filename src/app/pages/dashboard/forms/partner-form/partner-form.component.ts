import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IPartner } from '@app/core/models/partner.interface';

@Component({
  selector: 'app-partner-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './partner-form.component.html',
  styleUrl: './partner-form.component.css',
})
export class PartnerFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<PartnerFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { partner?: IPartner }
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      website: [''],
      contactEmail: ['', [Validators.email]],
      contactPhone: [''],
      partnershipLevel: ['BASIC', Validators.required],
      status: ['ACTIVE', Validators.required],
      description: ['', Validators.required],
      featured: [false],
      sortOrder: [0]
    });
  }

  ngOnInit(): void {
    if (this.data.partner) {
      this.isEditMode = true;
      this.form.patchValue(this.data.partner);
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