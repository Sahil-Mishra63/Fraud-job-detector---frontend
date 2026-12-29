
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-google-auth-callback',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-[#F5F6F4]">
      <div class="text-center">
        <h2 class="text-xl font-semibold text-[#243A4B]">
          {{ message }}
        </h2>
        <p class="text-gray-500 mt-2">Please wait...</p>
      </div>
    </div>
  `
})
export class GoogleAuthCallbackComponent implements OnInit {

  message = 'Completing Google sign-in...';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const code = this.route.snapshot.queryParamMap.get('code');

    if (!code) {
      this.message = 'Google sign-in failed. Please try again.';
      this.router.navigate(['/login']);
      return;
    }

    this.authService.loginWithGoogleCode(code).subscribe({
      next: response => {
        if (response.user.role === 'ADMIN') {
          this.router.navigate(['/admin/dashboard']);
        } else {
          this.router.navigate(['/dashboard']);
        }
      },
      error: error => {
        console.error('Google login error:', error);
        this.message = 'Google sign-in failed. Please try again.';
        this.router.navigate(['/login']);
      }
    });
  }
}
