
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import {JobAnalysisResponse} from '../../core/services/job-analysis.service';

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

  ngOnInit(): void {
    const stateData = history.state?.jobData;

    if (stateData?.jobDetails && stateData?.analysis) {
      this.resultData = stateData;
    }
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

}
