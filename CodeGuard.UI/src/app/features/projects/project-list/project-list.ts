import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ProjectService } from '../../../core/services/project';
import { AuthService } from '../../../core/services/auth';
import { UserService } from '../../../core/services/user';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-project-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, RouterModule, DatePipe],
  templateUrl: './project-list.html',
  styleUrl: './project-list.css'
})
export class ProjectListComponent implements OnInit {
  projectService = inject(ProjectService);
  authService = inject(AuthService);
  userService = inject(UserService);

  projects: any[] = [];
  displayedColumns: string[] = ['name', 'description', 'createdDate', 'actions'];
  isAdmin = false;

  selectedProjectId: number | null = null;
  teamMembers: any[] = [];

  ngOnInit() {
    this.isAdmin = this.authService.getCurrentUser()?.role === 0;
    this.loadProjects();
  }

  loadProjects() {
    this.projectService.getAll().subscribe(data => {
      this.projects = data.map(p => {
        let desc = p.description || '';
        let teamMembers: any[] = [];
        // First try the new detail-rich metadata
        const detailsMatch = desc.match(/<!--TEAM_DETAILS:(.*?)-->/);
        if (detailsMatch) {
          try { teamMembers = JSON.parse(detailsMatch[1]); } catch(e) {}
          desc = desc.replace(/<!--TEAM_DETAILS:(.*?)-->/, '').trim();
        } else {
          // Fallback to legacy ID-only metadata if existing
          const idMatch = desc.match(/<!--TEAM:(.*?)-->/);
          if (idMatch) {
            desc = desc.replace(/<!--TEAM:(.*?)-->/, '').trim();
          }
        }
        return { ...p, displayDescription: desc, teamMembers: teamMembers };
      });
    });
  }

  showTeam(projectId: number) {
    if (this.selectedProjectId === projectId) {
      this.selectedProjectId = null;
      return;
    }
    this.selectedProjectId = projectId;
    const project = this.projects.find(p => p.id === projectId);
    
    // Direct assignment from metadata-parsed objects, bypassing the restricted UserService.getAll()
    this.teamMembers = project?.teamMembers || [];
    
    // If we only have IDs (legacy data), we might still be stuck for Developers, 
    // but the new save logic will fix this moving forward.
    if (this.teamMembers.length > 0 && typeof this.teamMembers[0] === 'number' && this.isAdmin) {
      this.userService.getAll().subscribe(users => {
        this.teamMembers = users.filter(u => project.teamMembers.includes(u.id));
      });
    }
  }

  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.delete(id).subscribe(() => {
        this.loadProjects();
      });
    }
  }
}
