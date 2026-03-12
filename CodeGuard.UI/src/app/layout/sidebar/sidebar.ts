import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule, MatListModule],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent implements OnInit {
  authService = inject(AuthService);
  isAdmin = false;

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.isAdmin = user?.role === 0 || user?.role === 'Admin'; // Role enum: 0 is Admin
    });
  }
}
