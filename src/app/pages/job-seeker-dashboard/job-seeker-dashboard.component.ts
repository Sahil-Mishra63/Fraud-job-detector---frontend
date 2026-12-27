
import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { AuthService } from '../../core/services/auth.service';
import {DashboardService,DashboardStats,RecentAnalysis} from '../../core/services/dashboard.service';

@Component({
  selector: 'app-job-seeker-dashboard',
  standalone: true,
  imports: [RouterLink,RouterLinkActive,CommonModule,NavbarComponent],
  templateUrl: './job-seeker-dashboard.component.html',
  styleUrl: './job-seeker-dashboard.component.scss'
})
export class JobSeekerDashboardComponent implements OnInit {

  isSidebarOpen = false;

  userName = 'Job Seeker';
  currentDate = new Date();

  loading = true;
  errorMessage = '';

  analysisHistory: RecentAnalysis[] = [];

  historyLoading = true;
  historyError = '';

  historyCurrentPage = 1;
  historyTotalPages = 1;
  historyTotalRecords = 0;

  readonly historyPageSize = 10;

  stats: DashboardStats = {
    totalJobsAnalyzed: 0,
    genuinePostings: 0,
    potentiallyFraudulent: 0,
    savedReports: 0
  };

  recentAnalyses: RecentAnalysis[] = [];

  constructor(
    private authService: AuthService,
    private dashboardService: DashboardService
  ) {}

  ngOnInit(): void {
    this.loadUser();
    this.loadDashboard();
    this.loadAnalysisHistory();
  }

  loadUser(): void {
    const storedUser = this.authService.getCurrentUser();

    if (storedUser) {
      this.userName = storedUser.name;
    }

    // Refresh user information from the backend.
    this.authService.getMe().subscribe({
      next: response => {
        this.userName = response.user.name;
      },
      error: error => {
        console.error('Unable to refresh user information:', error);
      }
    });
  }

  loadDashboard(): void {
    this.loading = true;
    this.errorMessage = '';

    this.dashboardService.getDashboardData().subscribe({
      next: response => {
        if (response.success && response.data) {
          this.stats = response.data.stats;
          this.recentAnalyses = response.data.recentAnalyses || [];
        }

        this.loading = false;
      },
      error: error => {
        console.error('Dashboard loading error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load dashboard data.';

        this.loading = false;
      }
    });
  }

  loadAnalysisHistory(page: number = 1): void {
    this.historyLoading = true;
    this.historyError = '';

    this.dashboardService.getMyAnalysisHistory(
      page,
      this.historyPageSize
    ).subscribe({
      next: response => {
        if (response.success && response.data) {
          this.analysisHistory = response.data.analyses || [];

          this.historyCurrentPage =
            response.data.pagination.currentPage;

          this.historyTotalPages = Math.max(
            1,
            response.data.pagination.totalPages
          );

          this.historyTotalRecords =
            response.data.pagination.totalRecords;
        }

        this.historyLoading = false;
      },
      error: error => {
        console.error('Analysis history loading error:', error);

        this.historyError =
          error.error?.message ||
          'Unable to load your analysis history.';

        this.historyLoading = false;
      }
    });
  }

  changeHistoryPage(direction: number): void {
    const nextPage = this.historyCurrentPage + direction;

    if (nextPage >= 1 && nextPage <= this.historyTotalPages) {
      this.loadAnalysisHistory(nextPage);
    }
  }

  get greeting(): string {
    const hour = new Date().getHours();

    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';

    return 'Good Evening';
  }

  get firstName(): string {
    return this.userName.trim().split(' ')[0] || 'Job Seeker';
  }

  toggleSidebar(): void {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(): void {
    this.isSidebarOpen = false;
  }


  getResultLabel(item: RecentAnalysis): string {
    const analysis = item.analysis;

    if (
      analysis.is_fraudulent ||
      analysis.job_text_analysis?.label === 'FRAUDULENT'
    ) {
      return 'Potentially Fraudulent';
    }

    if (
      analysis.salary_analysis?.salary_warning ||
      analysis.recruitment_fee_flag
    ) {
      return 'Needs Review';
    }

    return 'Likely Genuine';
  }

  getResultClass(item: RecentAnalysis): string {
    const label = this.getResultLabel(item);

    if (label === 'Potentially Fraudulent') {
      return 'bg-red-50 text-red-700';
    }

    if (label === 'Needs Review') {
      return 'bg-amber-50 text-amber-700';
    }

    return 'bg-emerald-50 text-emerald-700';
  }

}
