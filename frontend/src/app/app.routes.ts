import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { BatchesComponent } from './pages/batches/batches.component';
import { AuthGuard } from './guards/auth.guard';

export const routes: Routes = [

  { path: '', redirectTo: '/login', pathMatch: 'full' },

  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  {
  path: '',
  component: DashboardComponent,
  canActivate: [AuthGuard],
  children: [

    { path: '', redirectTo: 'dashboard', pathMatch: 'full' },

    { path: 'dashboard', redirectTo: '', pathMatch: 'full' },

    { path: 'batches', component: BatchesComponent },

    { path: 'staff-attendance', loadComponent: () => import('./pages/staff-attendance/staff-attendance.component').then(m => m.StaffAttendanceComponent) },

    { path: 'student-attendance', loadComponent: () => import('./pages/student-attendance/student-attendance.component').then(m => m.StudentAttendanceComponent) },

    { path: 'leaves', loadComponent: () => import('./pages/leaves/leaves.component').then(m => m.LeavesComponent) },

    { path: 'daily-tasks', loadComponent: () => import('./pages/daily-tasks/daily-tasks.component').then(m => m.DailyTasksComponent) },

    { path: 'video-upload', loadComponent: () => import('./pages/video-upload/video-upload.component').then(m => m.VideoUploadComponent) }

  ]
},
  { path: '**', redirectTo: '/login' }
];