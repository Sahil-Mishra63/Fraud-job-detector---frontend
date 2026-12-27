
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminService, AdminAnalysis } from '../../core/services/admin.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-analysis-history',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './admin-analysis-history.component.html',
  styleUrl: './admin-analysis-history.component.scss'
})
export class AdminAnalysisHistoryComponent implements OnInit {

  analyses: AdminAnalysis[] = [];

  loading = true;
  errorMessage = '';

  currentPage = 1;
  totalPages = 1;
  totalRecords = 0;
  readonly pageSize = 10;

  selectedAnalysis: AdminAnalysis | null = null;
  detailLoading = false;
  detailError = '';

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.loadAnalyses();
  }

  loadAnalyses(page = 1): void {
    this.loading = true;
    this.errorMessage = '';

    this.adminService.getAllAnalyses(page, this.pageSize).subscribe({
      next: response => {
        this.analyses = response.data.analyses || [];

        this.currentPage = response.data.pagination.currentPage;
        this.totalPages = Math.max(
          1,
          response.data.pagination.totalPages
        );
        this.totalRecords = response.data.pagination.totalRecords;

        this.loading = false;
      },
      error: error => {
        console.error('Admin analysis history error:', error);

        this.errorMessage =
          error.error?.message || 'Unable to load analysis history.';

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

  openDetails(id: string): void {
    this.detailLoading = true;
    this.detailError = '';
    this.selectedAnalysis = null;

    this.adminService.getAnalysisDetails(id).subscribe({
      next: response => {
        this.selectedAnalysis = response.data;
        this.detailLoading = false;
      },
      error: error => {
        this.detailError =
          error.error?.message || 'Unable to load report details.';

        this.detailLoading = false;
      }
    });
  }

  closeDetails(): void {
    this.selectedAnalysis = null;
    this.detailError = '';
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
