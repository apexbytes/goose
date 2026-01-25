import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { User } from '@app/core/models/user.interface';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent {
  private fb = inject(FormBuilder);

  isEditMode = false;

  // Mock user data
  user: User = {
    id: '1',
    firstName: 'Farhan',
    lastName: 'Khamran',
    username: 'farhankhamran',
    email: 'haris@example.com',
    mobileNumber: '+1 234 567 8900',
    companyName: 'Prime Focus.',
    city: 'Harare',
    country: 'Zimbabwe',
    bio: 'Senior Software Engineer with a passion for building scalable web applications.',
    status: 'ACTIVE',
    isOnline: true,
    mfaEnabled: true,
    emailVerified: true,
    roles: [{ id: 1, name: 'ADMIN' }],
    createdAt: '2023-01-01T00:00:00Z',
    updatedAt: '2023-01-01T00:00:00Z'
  };

  profileForm: FormGroup;

  constructor() {
    this.profileForm = this.fb.group({
      firstName: [this.user.firstName, Validators.required],
      lastName: [this.user.lastName, Validators.required],
      email: [this.user.email, [Validators.required, Validators.email]],
      mobileNumber: [this.user.mobileNumber],
      companyName: [this.user.companyName],
      city: [this.user.city],
      country: [this.user.country],
      bio: [this.user.bio]
    });
  }

  toggleEditMode() {
    this.isEditMode = !this.isEditMode;
    if (!this.isEditMode) {
      this.profileForm.reset({
        firstName: this.user.firstName,
        lastName: this.user.lastName,
        email: this.user.email,
        mobileNumber: this.user.mobileNumber,
        companyName: this.user.companyName,
        city: this.user.city,
        country: this.user.country,
        bio: this.user.bio
      });
    }
  }

  saveProfile() {
    if (this.profileForm.valid) {
      this.user = { ...this.user, ...this.profileForm.value };
      this.isEditMode = false;
      // In a real app, you would make an API call here
    }
  }
}
