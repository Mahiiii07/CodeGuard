import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { BugService } from '../../../core/services/bug';
import { ProjectService } from '../../../core/services/project';
import { UserService } from '../../../core/services/user';
import { AuthService } from '../../../core/services/auth';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-bug-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatSelectModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './bug-form.html',
  styleUrl: './bug-form.css'
})
export class BugFormComponent implements OnInit {
  bugForm: FormGroup;
  isEditMode = false;
  bugId: number | null = null;
  isLoading = false;
  isAdmin = false;

  projects: any[] = [];
  users: any[] = [];

  priorities = [
    { value: 0, viewValue: 'Low' },
    { value: 1, viewValue: 'Medium' },
    { value: 2, viewValue: 'High' },
    { value: 3, viewValue: 'Critical' }
  ];

  statuses = [
    { value: 0, viewValue: 'Open' },
    { value: 1, viewValue: 'In Progress' },
    { value: 2, viewValue: 'Testing' },
    { value: 3, viewValue: 'Closed' }
  ];

  private fb = inject(FormBuilder);
  private bugService = inject(BugService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private authService = inject(AuthService);

  constructor() {
    this.bugForm = this.fb.group({
      title: ['', Validators.required],
      description: [''],
      priority: [0, Validators.required],
      status: [0], // Only shown in edit mode
      projectId: ['', Validators.required],
      assignedToUserId: [null]
    });
  }

  ngOnInit() {
    this.isAdmin = (this.authService.getCurrentUser() as any)?.role === 0;
    this.loadDropdownData();
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.bugId = +id;
        this.loadBug(this.bugId);
      }
    });
  }

  loadDropdownData() {
    this.projectService.getAll().subscribe(data => this.projects = data);
    this.userService.getAll().subscribe(data => this.users = data);
  }

  loadBug(id: number) {
    this.bugService.getById(id).subscribe(bug => {
      this.bugForm.patchValue({
        title: bug.title,
        description: bug.description,
        priority: bug.priority,
        status: bug.status,
        projectId: bug.projectId,
        assignedToUserId: bug.assignedToUserId
      });
    });
  }

  onSubmit() {
    if (this.bugForm.invalid) return;

    this.isLoading = true;
    if (this.isEditMode && this.bugId) {
      this.bugService.update(this.bugId, this.bugForm.value).subscribe({
        next: () => this.router.navigate(['/bugs', this.bugId]),
        error: () => this.isLoading = false
      });
    } else {
      this.bugService.create(this.bugForm.value).subscribe({
        next: (bug) => this.router.navigate(['/bugs', bug.id]),
        error: () => this.isLoading = false
      });
    }
  }
}
