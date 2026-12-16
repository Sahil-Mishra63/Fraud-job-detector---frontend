import { Routes } from '@angular/router';
import { JobSeekerDashboardComponent } from './pages/job-seeker-dashboard/job-seeker-dashboard.component';
import { AnalyzeJobComponent } from './pages/analyze-job/analyze-job.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: JobSeekerDashboardComponent
    },
    {
        path: 'analyze',
        component: AnalyzeJobComponent
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
