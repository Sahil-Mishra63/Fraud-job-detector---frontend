import { environment } from '../../../environments/environment';

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JobAnalysisRequest {
  title: string;
  location?: string | null;
  department?: string | null;
  employment_type?: string | null;

  salary_range?: string | null;
  salary?: number | null;
  experience_years?: number;

  required_education?: string | null;
  industry?: string | null;
  function?: string | null;

  company_profile?: string | null;
  description: string;
  requirements?: string | null;
  benefits?: string | null;

  employer_requests_fee: boolean;
  fee_amount_inr: number;

  telecommuting?: string | null;
  has_company_logo?: string | null;
  has_questions?: string | null;
}

export interface SalaryAnalysis {
  salary_provided: boolean;
  advertised_monthly_salary_inr: number | null;
  advertised_annual_salary_inr: number | null;

  benchmark_monthly_p10_inr: number | null;
  benchmark_monthly_median_inr: number | null;
  benchmark_monthly_p90_inr: number | null;

  benchmark_sample_count: number;
  benchmark_source: string;
  experience_band: string;

  salary_status: string;
  salary_warning: boolean;
}

export interface JobTextAnalysis {
  prediction: number;
  label: string;
}

export interface MLAnalysis {
  success: boolean;
  task: string;
  overall_status: string;
  overall_risk_score: number;
  is_fraudulent: boolean;

  job_text_analysis: JobTextAnalysis;
  salary_analysis: SalaryAnalysis;

  recruitment_fee_requested: boolean;
  recruitment_fee_amount_inr: number;
  recruitment_fee_flag: boolean;

  disclaimer: string;
}

export interface JobAnalysisData {
  id: string;
  jobDetails: JobAnalysisRequest;
  analysis: MLAnalysis;
  createdAt?: string;
}

export interface JobAnalysisResponse {
  success: boolean;
  message: string;
  data: JobAnalysisData;
}

@Injectable({
  providedIn: 'root'
})
export class JobAnalysisService {
  private readonly apiUrl = `${environment.apiUrl}/job-analysis`;

  constructor(private http: HttpClient) {}

  analyzeJob(jobData: JobAnalysisRequest): Observable<JobAnalysisResponse> {
    return this.http.post<JobAnalysisResponse>(this.apiUrl, jobData);
  }

  getAnalysisById(id: string): Observable<JobAnalysisResponse> {
    return this.http.get<JobAnalysisResponse>(`${this.apiUrl}/${id}`);
  }
}
