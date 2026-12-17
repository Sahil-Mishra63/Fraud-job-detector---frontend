import { Routes } from '@angular/router';
import { JobSeekerDashboardComponent } from './pages/job-seeker-dashboard/job-seeker-dashboard.component';
import { AnalyzeJobComponent } from './pages/analyze-job/analyze-job.component';
import { AnalysisResultComponent } from './pages/analysis-result/analysis-result.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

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
        path: 'analysis-result',
        component: AnalysisResultComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'register',
        component: RegisterComponent
    },
    {
        path: 'admin/dashboard',
        component: AdminDashboardComponent
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
