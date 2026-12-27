import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormsModule } from '@angular/forms';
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

  analyzeJobForm = this.fb.group({
    title: ['', Validators.required],
    location: [''],
    department: [''],
    employment_type: [''],

    salary_range: [''],
    salary: [null as number | null, Validators.min(0)],
    experience_years: [0, [
      Validators.min(0),
      Validators.max(60)
    ]],

    required_education: [''],
    industry: [''],
    function: [''],

    company_profile: [''],
    description: ['', Validators.required],
    requirements: [''],
    benefits: [''],

    employer_requests_fee: [
      null as boolean | null,
      Validators.required
    ],
    fee_amount_inr: [0],

    telecommuting: [''],
    has_company_logo: [''],
    has_questions: ['']
  });

  constructor(
    private fb: FormBuilder,
    private jobAnalysisService: JobAnalysisService,
    private router: Router
  ) {
    this.analyzeJobForm
      .get('employer_requests_fee')
      ?.valueChanges
      .subscribe(value => {

        const feeControl = this.analyzeJobForm.get('fee_amount_inr');

        if (value === true) {
          feeControl?.setValidators([
            Validators.required,
            Validators.min(1)
          ]);
        } else {
          feeControl?.clearValidators();
          feeControl?.setValue(0);
        }

        feeControl?.updateValueAndValidity();
      });
  }

  onSubmit(): void {

    if (this.analyzeJobForm.invalid) {
      this.analyzeJobForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.analysisResponse = null;

    const formValue = this.analyzeJobForm.getRawValue();

    const jobData = {
      ...formValue,

      salary:
        formValue.salary === null ||
        formValue.salary === undefined
          ? null
          : Number(formValue.salary),

      experience_years: Number(formValue.experience_years) || 0,

      employer_requests_fee:
        formValue.employer_requests_fee === true,

      fee_amount_inr:
        formValue.employer_requests_fee === true
          ? Number(formValue.fee_amount_inr) || 0
          : 0

    } as unknown as JobAnalysisRequest;

    this.jobAnalysisService.analyzeJob(jobData).subscribe({

      next: (response) => {

        this.isLoading = false;
        this.successMessage = response.message;
        this.analysisResponse = response;

        if (!response.data?.id) {
          this.errorMessage =
            'Analysis completed, but the report ID was not returned.';
          return;
        }

        // Navigate using the MongoDB report ID.
        this.router.navigate([
          '/analysis-result',
          response.data.id
        ]);

        console.log('Backend response:', response);
        console.log('Complete ML Analysis:', response.data.analysis);
        console.log('Salary Analysis:', response.data.analysis.salary_analysis);
        console.log('Job Text Analysis:', response.data.analysis.job_text_analysis);
      },

      error: (error) => {

        this.isLoading = false;

        this.errorMessage =
          error.error?.message || 'Please try again.';

        console.error('Job analysis error:', error);
      }

    });

    console.log('Job details ready for analysis:', jobData);
  }

  clearForm(): void {

    this.analyzeJobForm.reset({
      title: '',
      location: '',
      department: '',
      employment_type: '',

      salary_range: '',
      salary: null,
      experience_years: 0,

      required_education: '',
      industry: '',
      function: '',

      company_profile: '',
      description: '',
      requirements: '',
      benefits: '',

      employer_requests_fee: null,
      fee_amount_inr: 0,

      telecommuting: '',
      has_company_logo: '',
      has_questions: ''
    });

    this.errorMessage = '';
    this.successMessage = '';
    this.analysisResponse = null;
  }
  
}
