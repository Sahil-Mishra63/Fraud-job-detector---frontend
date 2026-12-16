import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-job-seeker-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './job-seeker-dashboard.component.html',
  styleUrl: './job-seeker-dashboard.component.scss'
})
export class JobSeekerDashboardComponent {

}
