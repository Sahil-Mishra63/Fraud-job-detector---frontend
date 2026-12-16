import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService, HealthResponse } from './core/services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{
  title = 'fake-job-detector';

  private apiService = inject(ApiService);

  backendStatus = 'Checking Backend...';

  ngOnInit(): void {
      this.apiService.checkBackend().subscribe({
        next: (response: HealthResponse) => {
          this.backendStatus = response.message;
        },
        error: (error) => {
          console.error('Backend connection failed', error);
          this.backendStatus = 'backend connection failed';
        }
      })
  }
}
