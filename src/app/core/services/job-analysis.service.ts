import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface JobAnalysisRequest {
  jobTitle: string | null;
  companyName: string | null;
  jobDescription: string | null;
  jobLocation: string | null;
  employmentType: string | null;
  salaryRange: string | null;
  requiredSkills: string | null;
  benefits: string | null;
  companyWebsite: string | null;
  recruiterEmail: string | null;
  applicationInstructions: string | null;
}

export interface JobAnalysisResponse {
  success: boolean;
  message: string;
  data: JobAnalysisRequest;
}

@Injectable({
  providedIn: 'root'
})
export class JobAnalysisService {
  private apiUrl = 'http://localhost:5000/api/job-analysis';
  constructor(private http: HttpClient) {}

  analyzeJob(jobData: JobAnalysisRequest): Observable<JobAnalysisResponse>{
    return this.http.post<JobAnalysisResponse>(this.apiUrl, jobData);
  }
  
}
