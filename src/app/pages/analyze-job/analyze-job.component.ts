import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { JobAnalysisRequest, JobAnalysisService, JobAnalysisResponse } from '../../core/services/job-analysis.service';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-analyze-job',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, NavbarComponent],
  templateUrl: './analyze-job.component.html',
  styleUrl: './analyze-job.component.scss'
})
export class AnalyzeJobComponent {

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  analysisResponse: JobAnalysisResponse | null = null;
  
  constructor(private fb: FormBuilder, private JobAnalysisService: JobAnalysisService, private router: Router){}

  analyzeJobForm = this.fb.group({
    jobTitle: ['', Validators.required],
    companyName: ['', Validators.required],
    jobDescription: ['', Validators.required],

    jobLocation: [''],
    employmentType: [''],
    salaryRange: [''],
    requiredSkills: [''],
    benefits: [''],
    companyWebsite: [''],
    recruiterEmail: ['', Validators.email],
    applicationInstructions: ['']
  });

  onSubmit() {
    if(this.analyzeJobForm.invalid){
      this.analyzeJobForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.analysisResponse = null;

    const jobData = this.analyzeJobForm.getRawValue() as JobAnalysisRequest;

    this.JobAnalysisService.analyzeJob(jobData).subscribe({

      next: (response) => {
        this.isLoading = false;
        this.successMessage = response.message;
        this.analysisResponse = response;
        this.router.navigate(['/analysis-result'], {
          state: {
            jobData: response.data
          }
        })

        console.log('Backend response ', response);
      },

      error: (error) => {
        this.isLoading = false;
        this.errorMessage = error.error?.message || 'Please try again';

        console.error('Job analysis error ', error);
      }
    })

    console.log('Job details ready for analysis ', jobData);
  }
  
}
