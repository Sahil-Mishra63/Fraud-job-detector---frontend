import { environment } from '../../../environments/environment';

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AdminStats {
  totalUsers: number;
  totalAnalyses: number;
  potentiallyFraudulent: number;
  genuinePostings: number;
  highRiskAnalyses: number;
  feeWarnings: number;
}

export interface RecentAnalysis {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  } | null;
  jobDetails: {
    title?: string;
    location?: string;
  };
  analysis: {
    overall_status?: string;
    overall_risk_score?: number;
    job_text_analysis?: {
      label?: string;
    };
  };
  createdAt: string;
}


export interface AdminAnalysis {
  _id: string;
  user: {
    _id: string;
    name: string;
    email: string;
  } | null;

  jobDetails: {
    title?: string;
    location?: string;
    company_profile?: string;
    employment_type?: string;
    salary_range?: string;
  };

  analysis: {
    overall_status?: string;
    overall_risk_score?: number;
    is_fraudulent?: boolean;
    recruitment_fee_flag?: boolean;
    recruitment_fee_requested?: boolean;
    recruitment_fee_amount_inr?: number;

    job_text_analysis?: {
      prediction?: number;
      label?: string;
    };

    salary_analysis?: {
      salary_warning?: boolean;
      salary_status?: string;
    };
  };

  createdAt: string;
}

export interface AdminAnalysesResponse {
  success: boolean;
  message: string;
  data: {
    analyses: AdminAnalysis[];
    pagination: Pagination;
  };
}

export interface AdminAnalysisDetailResponse {
  success: boolean;
  message: string;
  data: AdminAnalysis;
}


export interface AdminDashboardResponse {
  success: boolean;
  message: string;
  data: {
    stats: AdminStats;
    recentAnalyses: RecentAnalysis[];
  };
}

export interface AdminUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface Pagination {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  limit: number;
}

export interface AdminUsersResponse {
  success: boolean;
  message: string;
  data: {
    users: AdminUser[];
    pagination: Pagination;
  };
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private readonly apiUrl = `${environment.apiUrl}/admin`;

  constructor(private http: HttpClient) {}

  getDashboard(): Observable<AdminDashboardResponse> {
    return this.http.get<AdminDashboardResponse>(
      `${this.apiUrl}/dashboard`
    );
  }

  getUsers(page = 1, limit = 10): Observable<AdminUsersResponse> {
    const params = new HttpParams()
      .set('page', page)
      .set('limit', limit);

    return this.http.get<AdminUsersResponse>(
      `${this.apiUrl}/users`,
      { params }
    );
  }

  updateUserStatus(id: string, isActive: boolean): Observable<any> {
    return this.http.patch(
      `${this.apiUrl}/users/${id}/status`,
      { isActive }
    );
  }


   getAllAnalyses(
        page = 1,
        limit = 10
        ): Observable<AdminAnalysesResponse> {

        const params = new HttpParams()
            .set('page', page)
            .set('limit', limit);

        return this.http.get<AdminAnalysesResponse>(
            `${this.apiUrl}/analyses`,
            { params }
        );
    }

    getAnalysisDetails(
    id: string
    ): Observable<AdminAnalysisDetailResponse> {

    return this.http.get<AdminAnalysisDetailResponse>(
        `${this.apiUrl}/analyses/${id}`
    );
    }

}
