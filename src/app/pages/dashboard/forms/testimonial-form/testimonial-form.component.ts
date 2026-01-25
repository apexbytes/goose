import { Component, Inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ITestimonial } from '@app/core/models/testimonial.interface';

@Component({
  selector: 'app-testimonial-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './testimonial-form.component.html',
  styleUrl: './testimonial-form.component.css',
})
export class TestimonialFormComponent implements OnInit {
  form: FormGroup;
  isEditMode = false;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<TestimonialFormComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { testimonial?: ITestimonial }
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      designation: [''],
      company: [''],
      rating: [5, [Validators.required, Validators.min(1), Validators.max(5)]],
      message: ['', Validators.required],
      status: ['DRAFT', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.data.testimonial) {
      this.isEditMode = true;
      this.form.patchValue(this.data.testimonial);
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