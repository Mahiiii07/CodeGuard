import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ProjectService } from '../../../core/services/project';
import { AuthService } from '../../../core/services/auth';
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

  projects: any[] = [];
  displayedColumns: string[] = ['name', 'description', 'createdDate', 'actions'];
  isAdmin = false;

  ngOnInit() {
    this.isAdmin = this.authService.getCurrentUser()?.role === 0;
    this.loadProjects();
  }

  loadProjects() {
    this.projectService.getAll().subscribe(data => {
      this.projects = data;
    });
  }

  deleteProject(id: number) {
    if (confirm('Are you sure you want to delete this project?')) {
      this.projectService.delete(id).subscribe(() => {
        this.loadProjects();
      });
    }
  }
}
