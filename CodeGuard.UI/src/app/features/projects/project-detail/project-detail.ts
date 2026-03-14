import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { ProjectService } from '../../../core/services/project';
import { UserService } from '../../../core/services/user';
import { AuthService } from '../../../core/services/auth';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatDividerModule, MatChipsModule, RouterModule, DatePipe],
  templateUrl: './project-detail.html',
  styleUrl: './project-detail.css'
})
export class ProjectDetailComponent implements OnInit {
  project: any;
  teamMembers: any[] = [];
  isAdmin = false;
  isLoading = true;

  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);
  private authService = inject(AuthService);

  ngOnInit() {
    this.isAdmin = this.authService.getCurrentUser()?.role === 0;
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loadProjectDetails(+id);
      }
    });
  }

  loadProjectDetails(id: number) {
    this.isLoading = true;
    this.projectService.getById(id).subscribe({
      next: (project) => {
        let desc = project.description || '';
        let members: any[] = [];
        
        // Try detail-rich metadata first
        const detailsMatch = desc.match(/<!--TEAM_DETAILS:(.*?)-->/);
        if (detailsMatch) {
          try { members = JSON.parse(detailsMatch[1]); } catch(e) {}
          desc = desc.replace(/<!--TEAM_DETAILS:(.*?)-->/, '').trim();
        } else {
          // Fallback to legacy ID-only metadata
          const idMatch = desc.match(/<!--TEAM:(.*?)-->/);
          if (idMatch) {
             desc = desc.replace(/<!--TEAM:(.*?)-->/, '').trim();
             // Note: If only IDs exist, non-admins still won't see names until an Admin re-saves the project
          }
        }
        
        this.project = { ...project, displayDescription: desc };
        this.teamMembers = members;

        // If legacy IDs exist and user is Admin, we can fetch names... 
        // but the goal is to use the metadata objects for everyone.
        this.isLoading = false;
      },
      error: () => {
        this.router.navigate(['/projects']);
      }
    });
  }

  loadTeamMembers(ids: number[]) {
    if (!ids || ids.length === 0) return;
    this.userService.getAll().subscribe(users => {
      this.teamMembers = users.filter(u => ids.includes(u.id));
    });
  }
}
