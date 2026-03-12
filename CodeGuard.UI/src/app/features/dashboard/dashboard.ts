import { Component, inject, OnInit, ViewChild, ElementRef, AfterViewInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { BugService } from '../../core/services/bug';
import { ProjectService } from '../../core/services/project';
import { forkJoin } from 'rxjs';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('statusChart') statusChartRef!: ElementRef;
  @ViewChild('projectChart') projectChartRef!: ElementRef;

  bugService = inject(BugService);
  projectService = inject(ProjectService);

  totalBugs = 0;
  openBugs = 0;
  bugsByPriority = { low: 0, medium: 0, high: 0, critical: 0 };
  
  bugs: any[] = [];
  projects: any[] = [];

  statusChartInstance: any;
  projectChartInstance: any;

  ngOnInit() {
    forkJoin({
      bugs: this.bugService.getAll(),
      projects: this.projectService.getAll()
    }).subscribe((data: any) => {
      this.bugs = data.bugs;
      this.projects = data.projects;
      this.calculateStats();
      this.renderCharts();
    });
  }

  ngAfterViewInit() {
    if (this.bugs.length > 0) {
      this.renderCharts();
    }
  }

  ngOnDestroy() {
    if (this.statusChartInstance) this.statusChartInstance.destroy();
    if (this.projectChartInstance) this.projectChartInstance.destroy();
  }

  calculateStats() {
    this.totalBugs = this.bugs.length;
    this.openBugs = this.bugs.filter(b => b.status === 0).length; // 0 is Open

    this.bugsByPriority.low = this.bugs.filter(b => b.priority === 0).length;
    this.bugsByPriority.medium = this.bugs.filter(b => b.priority === 1).length;
    this.bugsByPriority.high = this.bugs.filter(b => b.priority === 2).length;
    this.bugsByPriority.critical = this.bugs.filter(b => b.priority === 3).length;
  }

  renderCharts() {
    if (!this.statusChartRef || !this.projectChartRef) return;
    
    // Status Chart
    const statusCounts = [
      this.bugs.filter(b => b.status === 0).length, // Open
      this.bugs.filter(b => b.status === 1).length, // InProgress
      this.bugs.filter(b => b.status === 2).length, // Testing
      this.bugs.filter(b => b.status === 3).length, // Closed
    ];

    if (this.statusChartInstance) this.statusChartInstance.destroy();
    this.statusChartInstance = new Chart(this.statusChartRef.nativeElement, {
      type: 'pie',
      data: {
        labels: ['Open', 'In Progress', 'Testing', 'Closed'],
        datasets: [{
          data: statusCounts,
          backgroundColor: ['#3b82f6', '#8b5cf6', '#f59e0b', '#10b981']
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });

    // Project Chart
    const projectLabels = this.projects.map(p => p.name);
    const bugsPerProject = this.projects.map(p => this.bugs.filter(b => b.projectId === p.id).length);

    if (this.projectChartInstance) this.projectChartInstance.destroy();
    this.projectChartInstance = new Chart(this.projectChartRef.nativeElement, {
      type: 'bar',
      data: {
        labels: projectLabels,
        datasets: [{
          label: 'Bugs',
          data: bugsPerProject,
          backgroundColor: '#4f46e5'
        }]
      },
      options: { responsive: true, maintainAspectRatio: false }
    });
  }
}
