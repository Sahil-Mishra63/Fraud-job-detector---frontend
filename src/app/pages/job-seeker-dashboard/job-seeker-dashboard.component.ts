import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule, NgClass } from '@angular/common';
import { NavbarComponent } from '../../shared/components/navbar/navbar.component';

@Component({
  selector: 'app-job-seeker-dashboard',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgClass, CommonModule, NavbarComponent],
  templateUrl: './job-seeker-dashboard.component.html',
  styleUrl: './job-seeker-dashboard.component.scss'
})
export class JobSeekerDashboardComponent {

  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar(){
    this.isSidebarOpen = false;
  }
}
