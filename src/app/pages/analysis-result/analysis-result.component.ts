import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { JobAnalysisRequest } from '../../core/services/job-analysis.service';
import { CommonModule } from '@angular/common';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-analysis-result',
  standalone: true,
  imports: [CommonModule, RouterLink, NavbarComponent],
  templateUrl: './analysis-result.component.html',
  styleUrl: './analysis-result.component.scss'
})
export class AnalysisResultComponent implements OnInit{
  jobData: JobAnalysisRequest | null = null;

  ngOnInit(): void{
    this.jobData = history.state?.jobData || null;
  }
}
