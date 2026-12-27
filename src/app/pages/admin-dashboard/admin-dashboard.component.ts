import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AdminService, AdminStats, RecentAnalysis, AdminUser } from '../../core/services/admin.service';
@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.scss'
})
export class AdminDashboardComponent implements OnInit{

  loading = true;
  errorMessage = '';

  stats: AdminStats = {
    totalUsers: 0,
    totalAnalyses: 0,
    potentiallyFraudulent: 0,
    genuinePostings: 0,
    highRiskAnalyses: 0,
    feeWarnings: 0
  };

  recentAnalyses: RecentAnalysis[] = [];
  users: AdminUser[] = [];

  usersLoading = false;
  currentPage = 1;
  totalPages = 1;
  totalUsers = 0;

  updatingUserId: string | null = null;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadDashboard();
    this.loadUsers();
  }

  loadDashboard(): void {
    this.loading = true;
    this.errorMessage = '';

    this.adminService.getDashboard().subscribe({
      next: (response) => {
        this.stats = response.data.stats;
        this.recentAnalyses = response.data.recentAnalyses || [];
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage =
          error.error?.message || 'Unable to load dashboard data.';
        this.loading = false;
      }
    });
  }

  loadUsers(page = 1): void {
    this.usersLoading = true;

    this.adminService.getUsers(page, 5).subscribe({
      next: (response) => {
        this.users = response.data.users || [];
        this.currentPage = response.data.pagination.currentPage;
        this.totalPages = Math.max(
          1,
          response.data.pagination.totalPages
        );
        this.totalUsers = response.data.pagination.totalRecords;
        this.usersLoading = false;
      },
      error: () => {
        this.usersLoading = false;
      }
    });
  }

  changePage(direction: number): void {
    const nextPage = this.currentPage + direction;

    if (nextPage >= 1 && nextPage <= this.totalPages) {
      this.loadUsers(nextPage);
    }
  }

  toggleUserStatus(user: AdminUser): void {
    const newStatus = !user.isActive;

    const confirmed = window.confirm(
      `Are you sure you want to ${newStatus ? 'activate' : 'deactivate'} ${user.name}'s account?`
    );

    if (!confirmed) return;

    this.updatingUserId = user._id;

    this.adminService.updateUserStatus(user._id, newStatus).subscribe({
      next: () => {
        user.isActive = newStatus;
        this.updatingUserId = null;
      },
      error: (error) => {
        alert(error.error?.message || 'Unable to update account status.');
        this.updatingUserId = null;
      }
    });
  }

  getRiskClass(status?: string): string {
    switch (status) {
      case 'HIGH RISK':
        return 'risk-high';
      case 'REVIEW REQUIRED':
        return 'risk-review';
      case 'LOWER RISK':
        return 'risk-low';
      default:
        return 'risk-neutral';
    }
  }
}
