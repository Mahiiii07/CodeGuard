import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../../core/services/user';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatInputModule, MatSelectModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit {
  userService = inject(UserService);
  fb = inject(FormBuilder);

  users: any[] = [];
  displayedColumns: string[] = ['name', 'email', 'role', 'actions'];
  
  showForm = false;
  userForm: FormGroup;
  isEditMode = false;
  currentUserId: number | null = null;
  isLoading = false;

  roles = [
    { value: 0, viewValue: 'Admin' },
    { value: 1, viewValue: 'Developer' },
    { value: 2, viewValue: 'Tester' }
  ];

  constructor() {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.minLength(6)]],
      role: [1, Validators.required]
    });
  }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {
    this.userService.getAll().subscribe(data => {
      this.users = data;
    });
  }

  openCreateForm() {
    this.isEditMode = false;
    this.currentUserId = null;
    this.userForm.reset({ role: 1 });
    this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.showForm = true;
  }

  openEditForm(user: any) {
    this.isEditMode = true;
    this.currentUserId = user.id;
    this.userForm.patchValue({
      name: user.name,
      email: user.email,
      role: user.role,
      password: '' // Optional for edit
    });
    this.userForm.get('password')?.clearValidators();
    this.userForm.get('password')?.setValidators([Validators.minLength(6)]);
    this.userForm.get('password')?.updateValueAndValidity();
    this.showForm = true;
  }

  cancelForm() {
    this.showForm = false;
    this.userForm.reset();
  }

  onSubmit() {
    if (this.userForm.invalid) return;
    this.isLoading = true;

    if (this.isEditMode && this.currentUserId) {
      this.userService.update(this.currentUserId, this.userForm.value).subscribe({
        next: () => {
          this.loadUsers();
          this.cancelForm();
          this.isLoading = false;
        },
        error: () => this.isLoading = false
      });
    } else {
      this.userService.create(this.userForm.value).subscribe({
        next: () => {
          this.loadUsers();
          this.cancelForm();
          this.isLoading = false;
        },
        error: () => this.isLoading = false
      });
    }
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.userService.delete(id).subscribe(() => {
        this.loadUsers();
      });
    }
  }

  getRoleText(role: number) {
    switch(role) {
      case 0: return 'Admin';
      case 1: return 'Developer';
      case 2: return 'Tester';
      default: return 'Unknown';
    }
  }
}
