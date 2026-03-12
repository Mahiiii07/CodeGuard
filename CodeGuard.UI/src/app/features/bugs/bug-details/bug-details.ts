import { Component, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BugService } from '../../../core/services/bug';
import { CommentService } from '../../../core/services/comment';
import { AuthService } from '../../../core/services/auth';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDividerModule } from '@angular/material/divider';
import { MatChipsModule } from '@angular/material/chips';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-bug-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatButtonModule, MatIconModule, MatInputModule, MatDividerModule, MatChipsModule, MatSelectModule, RouterModule, DatePipe],
  templateUrl: './bug-details.html',
  styleUrl: './bug-details.css'
})
export class BugDetailsComponent implements OnInit {
  bug: any;
  comments: any[] = [];
  commentForm: FormGroup;
  bugId!: number;
  currentUser: any;
  isDeveloper = false;
  
  statuses = [
    { value: 0, viewValue: 'Open' },
    { value: 1, viewValue: 'In Progress' },
    { value: 2, viewValue: 'Testing' },
    { value: 3, viewValue: 'Closed' }
  ];
  
  private route = inject(ActivatedRoute);
  private bugService = inject(BugService);
  private commentService = inject(CommentService);
  private authService = inject(AuthService);
  private fb = inject(FormBuilder);

  constructor() {
    this.currentUser = this.authService.getCurrentUser();
    this.isDeveloper = this.currentUser?.role === 1;
    this.commentForm = this.fb.group({
      commentText: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.bugId = +id;
        this.loadBugDetails();
        this.loadComments();
      }
    });
  }

  loadBugDetails() {
    this.bugService.getById(this.bugId).subscribe(data => {
      this.bug = data;
    });
  }

  loadComments() {
    this.commentService.getByBugId(this.bugId).subscribe(data => {
      this.comments = data;
    });
  }

  postComment() {
    if (this.commentForm.invalid) return;

    const newComment = {
      bugId: this.bugId,
      commentText: this.commentForm.value.commentText
    };

    this.commentService.create(newComment).subscribe(() => {
      this.commentForm.reset();
      this.loadComments(); // Refresh comment thread
    });
  }

  updateStatus(newStatus: number) {
    const updateData = { ...this.bug, status: newStatus };
    this.bugService.update(this.bugId, updateData).subscribe(() => {
      this.loadBugDetails();
    });
  }

  deleteComment(id: number) {
    if (confirm('Are you sure you want to delete this comment?')) {
      this.commentService.delete(id).subscribe(() => {
        this.loadComments();
      });
    }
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
