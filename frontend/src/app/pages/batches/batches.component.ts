import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-batches',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './batches.component.html',
  styleUrls: ['./batches.component.css']
})
export class BatchesComponent implements OnInit {

  showAddForm = false;

  batches: any[] = [];
  teachers: any[] = [];

  // stats
  total = 0;
  active = 0;
  inactive = 0;

  newBatch = {
    batchName: '',
    startDate: '',
    endDate: '',
    teacherId: '',
    status: 1
  };

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadBatches();
    this.loadTeachers();
  }

  // 🔥 LOAD BATCHES
  loadBatches() {
    this.authService.getBatches().subscribe((res: any) => {
      this.batches = res.data;

      this.total = this.batches.length;
      this.active = this.batches.filter(b => b.status == 1).length;
      this.inactive = this.batches.filter(b => b.status == 0).length;
    });
  }

  // 🔥 LOAD TEACHERS
  loadTeachers() {
    this.authService.getTeachers().subscribe((res: any) => {
      this.teachers = res.data;
    });
  }

  // 🔥 ADD BATCH
  addBatch() {
    if (!this.newBatch.batchName || !this.newBatch.teacherId) return;

    this.authService.createBatch(this.newBatch).subscribe({
      next: () => {
        this.loadBatches();
        this.showAddForm = false;

        this.newBatch = {
          batchName: '',
          startDate: '',
          endDate: '',
          teacherId: '',
          status: 1
        };
      }
    });
  }

  // 🔥 GET TEACHER NAME
  getTeacherName(id: any) {
    const t = this.teachers.find(x => x.id == id);
    return t ? t.userName : '-';
  }
}