import { environment } from '../../../environments/environment';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardStats {
  totalJobsAnalyzed: number;
  genuinePostings: number;
  potentiallyFraudulent: number;
  savedReports: number;
}

export interface RecentAnalysis {
  _id: string;
  jobDetails: {
    title: string;
    location?: string;
    company_profile?: string;
  };
  analysis: {
    overall_status: string;
    overall_risk_score: number;
    is_fraudulent: boolean;
    job_text_analysis: {
      prediction: number;
      label: string;
    };
    salary_analysis?: {
      salary_warning: boolean;
    };
    recruitment_fee_flag?: boolean;
  };
  createdAt: string;
  isSaved: boolean;
}

export interface DashboardResponse {
  success: boolean;
  message: string;
  data: {
    stats: DashboardStats;
    recentAnalyses: RecentAnalysis[];
  };
}

export interface HistoryPagination {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
}

export interface AnalysisHistoryResponse {
  success: boolean;
  message: string;
  data: {
    analyses: RecentAnalysis[];
    pagination: HistoryPagination;
  };
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private readonly apiUrl = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getDashboardData(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(this.apiUrl);
  }

  getMyAnalysisHistory(
    page: number = 1,
    limit: number = 10
    ): Observable<AnalysisHistoryResponse> {
    return this.http.get<AnalysisHistoryResponse>(
        `${this.apiUrl}/history?page=${page}&limit=${limit}`
    );
    }
}
