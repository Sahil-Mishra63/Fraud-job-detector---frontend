
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {AdminService,  AdminAnalysis } from '../../core/services/admin.service';
import { DashboardService, RecentAnalysis } from '../../core/services/dashboard.service';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-analysis-history',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './analysis-history.component.html',
  styleUrl: './analysis-history.component.scss'
})
export class AnalysisHistoryComponent implements OnInit {

  analyses: RecentAnalysis[] = [];

  loading = true;
  errorMessage = '';

  currentPage = 1;
  totalPages = 1;
  totalRecords = 0;
  readonly pageSize = 10;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadAnalyses();
  }

  loadAnalyses(page = 1): void {
    this.loading = true;
    this.errorMessage = '';

    this.dashboardService
      .getMyAnalysisHistory(page, this.pageSize)
      .subscribe({
        next: (response) => {
          this.analyses = response.data.analyses || [];

          this.currentPage =
            response.data.pagination.currentPage;

          this.totalPages = Math.max(
            1,
            response.data.pagination.totalPages
          );

          this.totalRecords =
            response.data.pagination.totalRecords;

          this.loading = false;
        },
        error: (error) => {
          console.error('Analysis history error:', error);

          this.errorMessage =
            error.error?.message ||
            'Unable to load your analysis history.';

          this.loading = false;
        }
      });
  }

  changePage(direction: number): void {
    const nextPage = this.currentPage + direction;

    if (nextPage >= 1 && nextPage <= this.totalPages) {
      this.loadAnalyses(nextPage);
    }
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

  getClassificationClass(label?: string): string {
    return label === 'FRAUDULENT'
      ? 'classification-fraud'
      : label === 'LIKELY_GENUINE'
        ? 'classification-genuine'
        : 'classification-neutral';
  }
}
