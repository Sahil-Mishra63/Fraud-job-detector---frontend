
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';

import {JobAnalysisResponse, JobAnalysisService} from '../../core/services/job-analysis.service';

import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-analysis-result',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './analysis-result.component.html',
  styleUrl: './analysis-result.component.scss'
})
export class AnalysisResultComponent implements OnInit {

  resultData: JobAnalysisResponse['data'] | null = null;

  isLoading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private jobAnalysisService: JobAnalysisService
  ) {}

  ngOnInit(): void {
    const analysisId = this.route.snapshot.paramMap.get('id');

    if (!analysisId) {
      this.isLoading = false;
      this.errorMessage = 'Invalid analysis report. Please try again.';
      return;
    }

    this.loadAnalysis(analysisId);
  }

  loadAnalysis(id: string): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.jobAnalysisService.getAnalysisById(id).subscribe({

      next: (response) => {
        this.isLoading = false;

        if (response.success && response.data) {
          this.resultData = response.data;
        } else {
          this.errorMessage = 'Unable to load the analysis report.';
        }
      },

      error: (error) => {
        this.isLoading = false;
        this.resultData = null;

        this.errorMessage =
          error.error?.message ||
          'Unable to retrieve this analysis report. Please try again.';
        
        console.error('Analysis report loading error:', error);
      }

    });
  }

  get riskScore(): number {
    const score = this.resultData?.analysis?.overall_risk_score ?? 0;

    return Math.min(100, Math.max(0, Number(score) || 0));
  }

  get hasSalaryWarning(): boolean {
    return this.resultData?.analysis?.salary_analysis?.salary_warning === true;
  }

  get hasFeeWarning(): boolean {
    return this.resultData?.analysis?.recruitment_fee_flag === true;
  }

  get hasFraudPrediction(): boolean {
    return this.resultData?.analysis?.is_fraudulent === true;
  }

  get hasIndicators(): boolean {
    return (
      this.hasSalaryWarning ||
      this.hasFeeWarning ||
      this.hasFraudPrediction
    );
  }

  get riskStatus(): string {
    return this.resultData?.analysis?.overall_status || 'NOT AVAILABLE';
  }

  get modelClassification(): string {
    return this.resultData?.analysis?.job_text_analysis?.label
      ?.replace(/_/g, ' ') || 'NOT AVAILABLE';
  }

  get salaryAnalysis() {
    return this.resultData?.analysis?.salary_analysis;
  }

  get salaryStatus(): string {
    const status = this.salaryAnalysis?.salary_status;

    if (!status) {
      return 'No status available';
    }

    return status.replace(/_/g, ' ');
  }
}
