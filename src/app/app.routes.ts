import { Routes } from '@angular/router';
import { JobSeekerDashboardComponent } from './pages/job-seeker-dashboard/job-seeker-dashboard.component';
import { AnalyzeJobComponent } from './pages/analyze-job/analyze-job.component';
import { AnalysisResultComponent } from './pages/analysis-result/analysis-result.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';

import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
    },
    {
        path: 'dashboard',
        component: JobSeekerDashboardComponent,
        canActivate: [authGuard, roleGuard],
        data: {roles: ['JOB_SEEKER']}
    },
    {
        path: 'analyze',
        component: AnalyzeJobComponent,
        canActivate: [authGuard, roleGuard],
        data: {roles: ['JOB_SEEKER']}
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
        component: AdminDashboardComponent,
        canActivate: [authGuard, roleGuard],
        data: {roles: ['ADMIN']}
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
