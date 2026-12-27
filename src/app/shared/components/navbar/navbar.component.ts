import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLinkActive, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

  constructor(private authService: AuthService, private router: Router){}

  isSidebarOpen = false;
  isHamburger = true;

  get currentUser() {
    return this.authService.getCurrentUser();
  }

  get userName(): string {
    return this.currentUser?.name || 'Job Seeker';
  }

  get userInitials(): string {
    const name = this.userName.trim();

    if (!name) {
      return 'U';
    }

    const words = name.split(/\s+/);

    if (words.length === 1) {
      return words[0].charAt(0).toUpperCase();
    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();
  }

  get userRole(): string {
    const role = this.currentUser?.role;

    if (role === 'ADMIN') {
      return 'Administrator';
    }

    if (role === 'JOB_SEEKER') {
      return 'Job Seeker';
    }

    return 'User';
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
    this.isHamburger = !this.isHamburger;
    
  }

  closeSidebar(){
    this.isSidebarOpen = false;
    this.isHamburger = true;
  }

  logout(): void {
    this.authService.logout();
    this.closeSidebar();
    this.router.navigate(['/login']);
  }
}
