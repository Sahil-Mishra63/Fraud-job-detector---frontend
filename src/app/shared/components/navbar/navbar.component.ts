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
