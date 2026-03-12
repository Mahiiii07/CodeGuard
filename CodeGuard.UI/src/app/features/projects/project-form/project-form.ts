import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ProjectService } from '../../../core/services/project';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectFormComponent implements OnInit {
  projectForm: FormGroup;
  isEditMode = false;
  projectId: number | null = null;
  isLoading = false;

  private fb = inject(FormBuilder);
  private projectService = inject(ProjectService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: ['']
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.projectId = +id;
        this.loadProject(this.projectId);
      }
    });
  }

  loadProject(id: number) {
    this.projectService.getById(id).subscribe(project => {
      this.projectForm.patchValue({
        name: project.name,
        description: project.description
      });
    });
  }

  onSubmit() {
    if (this.projectForm.invalid) return;

    this.isLoading = true;
    if (this.isEditMode && this.projectId) {
      this.projectService.update(this.projectId, this.projectForm.value).subscribe({
        next: () => this.router.navigate(['/projects']),
        error: () => this.isLoading = false
      });
    } else {
      this.projectService.create(this.projectForm.value).subscribe({
        next: () => this.router.navigate(['/projects']),
        error: () => this.isLoading = false
      });
    }
  }
}
