
import { Routes } from '@angular/router';
import { JobSeekerDashboardComponent } from './pages/job-seeker-dashboard/job-seeker-dashboard.component';
import { AnalyzeJobComponent } from './pages/analyze-job/analyze-job.component';
import { AnalysisResultComponent } from './pages/analysis-result/analysis-result.component';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { AnalysisHistoryComponent } from './pages/analysis-history/analysis-history.component';
import { AdminAnalysisHistoryComponent } from './pages/admin-analysis-history/admin-analysis-history.component';
import { GoogleAuthCallbackComponent } from './pages/google-auth-callback/google-auth-callback.component';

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
        path: 'analysis-result/:id',
        component: AnalysisResultComponent
    },
    {
        path: 'login',
        component: LoginComponent
    },
    {
        path: 'auth/callback',
        component: GoogleAuthCallbackComponent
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
        path: 'admin/analysis-history',
        component: AdminAnalysisHistoryComponent,
        canActivate: [authGuard, roleGuard],
        data: {roles: ['ADMIN']}
    },
    {
        path: 'history',
        component: AnalysisHistoryComponent,
        canActivate: [authGuard, roleGuard],
        data: {roles: ['JOB_SEEKER']}
    },
    {
        path: '**',
        redirectTo: 'dashboard'
    }
];
