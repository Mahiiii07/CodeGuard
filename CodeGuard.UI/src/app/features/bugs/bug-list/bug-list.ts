import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { BugService } from '../../../core/services/bug';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { RouterModule, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-bug-list',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatButtonModule, MatIconModule, MatCardModule, MatChipsModule, RouterModule, DatePipe],
  templateUrl: './bug-list.html',
  styleUrl: './bug-list.css'
})
export class BugListComponent implements OnInit {
  bugService = inject(BugService);
  route = inject(ActivatedRoute);

  bugs: any[] = [];
  displayedColumns: string[] = ['id', 'title', 'project', 'priority', 'status', 'createdDate', 'actions'];

  ngOnInit() {
    this.route.queryParams.subscribe(params => {
      const projectId = params['project'];
      if (projectId) {
        this.loadBugsByProject(+projectId);
      } else {
        this.loadBugs();
      }
    });
  }

  loadBugs() {
    this.bugService.getAll().subscribe(data => {
      this.bugs = data;
    });
  }

  loadBugsByProject(projectId: number) {
    this.bugService.getByProject(projectId).subscribe(data => {
      this.bugs = data;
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
