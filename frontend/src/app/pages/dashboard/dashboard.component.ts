import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd, RouterOutlet } from '@angular/router';
import { SidebarComponent } from '../../layouts/sidebar/sidebar.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, SidebarComponent,RouterOutlet ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  user: any;
  roleId: number = 0;
  isDashboardPage = false;

  stats: any = {
    totalStaff: 0,
    totalStudents: 0,
    activeBatches: 0
  };

  constructor(
    private router: Router,
    private authService: AuthService
  ) {}

 ngOnInit(): void {

  // 🔥 Get user
  const data = localStorage.getItem('currentUser');
  if (data) {
    this.user = JSON.parse(data);
    this.roleId = Number(this.user.roleId);
  }

  // ✅ FIRST LOAD FIX (IMPORTANT)
  const currentUrl = this.router.url;
  this.isDashboardPage =
    currentUrl === '/' ||
    currentUrl === '/dashboard';

  // 🔥 Route change detect
  this.router.events.subscribe(event => {
    if (event instanceof NavigationEnd) {
      this.isDashboardPage =
        event.url === '/' ||
        event.url === '/dashboard';
    }
  });

  // 🔥 Load stats
  this.loadStats();
}

  loadStats() {
    this.authService.getDashboardStats().subscribe((res: any) => {
      this.stats = res.data;
    });
  }
}