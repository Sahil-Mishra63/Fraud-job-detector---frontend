import { Routes } from '@angular/router';
import { JobSeekerDashboardComponent } from './pages/job-seeker-dashboard/job-seeker-dashboard.component';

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
        path: '**',
        redirectTo: 'dashboard'
    }
];
