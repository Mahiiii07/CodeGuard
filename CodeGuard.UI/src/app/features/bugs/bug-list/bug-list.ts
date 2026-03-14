import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BugService } from '../../../core/services/bug';
import { ProjectService } from '../../../core/services/project';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-bug-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatChipsModule, RouterModule, DatePipe],
  templateUrl: './bug-list.html',
  styleUrl: './bug-list.css'
})
export class BugListComponent implements OnInit {
  bugService = inject(BugService);
  projectService = inject(ProjectService);
  route = inject(ActivatedRoute);

  bugs: any[] = [];
  projectsForFilter: any[] = [];
  displayedColumns: string[] = ['id', 'title', 'project', 'priority', 'status', 'createdDate', 'actions'];

  searchTerm = '';
  priorityFilter = '';
  statusFilter = '';
  projectFilter = '';

  ngOnInit() {
    this.projectService.getAll().subscribe(data => this.projectsForFilter = data);
    
    this.route.queryParams.subscribe(params => {
      const projectId = params['project'];
      const search = params['search'];
      if (search) {
        this.searchTerm = search;
      }
      if (projectId) {
        this.projectFilter = projectId.toString();
      }
      // Always load all bugs to ensure the client-side filter has the full set to work with
      this.loadBugs();
    });
  }

  loadBugs() {
    this.bugService.getAll().subscribe(data => {
      this.bugs = data;
    });
  }

  get filteredBugs() {
    if (!this.bugs) return [];
    
    return this.bugs.filter(b => {
      const title = (b.title || '').toLowerCase();
      const projName = (b.projectName || b.project?.name || '').toLowerCase();
      const search = (this.searchTerm || '').toLowerCase();
      
      const bPriority = b.priority != null ? b.priority.toString() : '';
      const bStatus = b.status != null ? b.status.toString() : '';
      const bProjectId = b.projectId != null ? b.projectId.toString() : (b.project?.id != null ? b.project.id.toString() : '');

      const matchSearch = !search || title.includes(search) || projName.includes(search);
      const matchPriority = this.priorityFilter === '' || bPriority === this.priorityFilter;
      const matchStatus = this.statusFilter === '' || bStatus === this.statusFilter;
      const matchProject = this.projectFilter === '' || bProjectId === this.projectFilter;

      return matchSearch && matchPriority && matchStatus && matchProject;
    });
  }

  getPriorityClass(priority: number) {
    switch (priority) {
      case 0: return 'priority-low';
      case 1: return 'priority-medium';
      case 2: return 'priority-high';
      case 3: return 'priority-critical';
      default: return '';
    }
  }

  getPriorityText(priority: number) {
    switch (priority) {
      case 0: return 'Low';
      case 1: return 'Medium';
      case 2: return 'High';
      case 3: return 'Critical';
      default: return 'Unknown';
    }
  }

  getStatusClass(status: number) {
    switch (status) {
      case 0: return 'status-open';
      case 1: return 'status-inprogress';
      case 2: return 'status-testing';
      case 3: return 'status-closed';
      default: return '';
    }
  }

  getStatusText(status: number) {
    switch (status) {
      case 0: return 'Open';
      case 1: return 'In Progress';
      case 2: return 'Testing';
      case 3: return 'Closed';
      default: return 'Unknown';
    }
  }
}
