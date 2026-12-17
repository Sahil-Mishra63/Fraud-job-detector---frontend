import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLinkActive, RouterLink],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent {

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
}
