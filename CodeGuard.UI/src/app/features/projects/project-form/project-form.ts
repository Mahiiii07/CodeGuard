import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { ProjectService } from '../../../core/services/project';
import { UserService } from '../../../core/services/user';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-project-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatInputModule, MatButtonModule, MatIconModule, MatSelectModule, RouterModule],
  templateUrl: './project-form.html',
  styleUrl: './project-form.css'
})
export class ProjectFormComponent implements OnInit {
  projectForm: FormGroup;
  isEditMode = false;
  projectId: number | null = null;
  isLoading = false;
  availableUsers: any[] = [];

  private fb = inject(FormBuilder);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  constructor() {
    this.projectForm = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      teamIds: [[]]
    });
  }

  ngOnInit() {
    this.userService.getAll().subscribe(users => {
      this.availableUsers = users;
    });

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
      let desc = project.description || '';
      let tIds: number[] = [];
      
      // Try detail-rich metadata first
      const detailsMatch = desc.match(/<!--TEAM_DETAILS:(.*?)-->/);
      if (detailsMatch) {
        try { 
          const members = JSON.parse(detailsMatch[1]);
          tIds = members.map((m: any) => m.id);
        } catch(e) {}
        desc = desc.replace(/<!--TEAM_DETAILS:(.*?)-->/, '').trim();
      } else {
        // Fallback to legacy
        const match = desc.match(/<!--TEAM:(.*?)-->/);
        if (match) {
          try { tIds = JSON.parse(match[1]); } catch(e) {}
          desc = desc.replace(/<!--TEAM:(.*?)-->/, '').trim();
        }
      }

      this.projectForm.patchValue({
        name: project.name,
        description: desc,
        teamIds: tIds
      });
    });
  }

  onSubmit() {
    if (this.projectForm.invalid) return;

    this.isLoading = true;
    const formVal = this.projectForm.value;
    
    // Map teamIds to full objects (id, name, role) from availableUsers
    const selectedTeam = (formVal.teamIds || []).map((id: number) => {
      const user = this.availableUsers.find(u => u.id === id);
      return user ? { id: user.id, name: user.name, role: user.role } : null;
    }).filter((u: any) => u !== null);

    // Encode full team details into the description
    const teamMetadata = selectedTeam.length > 0 ? ` <!--TEAM_DETAILS:${JSON.stringify(selectedTeam)}-->` : '';
    const payload = {
      name: formVal.name,
      description: (formVal.description || '') + teamMetadata
    };

    if (this.isEditMode && this.projectId) {
      this.projectService.update(this.projectId, payload).subscribe({
        next: () => this.router.navigate(['/projects']),
        error: () => this.isLoading = false
      });
    } else {
      this.projectService.create(payload).subscribe({
        next: () => this.router.navigate(['/projects']),
        error: () => this.isLoading = false
      });
    }
  }
}
