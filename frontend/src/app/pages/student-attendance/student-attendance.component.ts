import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-attendance.component.html',
  styleUrls: ['./student-attendance.component.css']
})
export class StudentAttendanceComponent {
  selectedBatch: string = 'BCA-1';
  selectedDate: string = new Date().toISOString().split('T')[0];
  
  studentList = [
    { rollNo: '2024001', name: 'Alice Johnson', batch: 'BCA-1', status: 'Present' },
    { rollNo: '2024002', name: 'Bob Smith', batch: 'BCA-1', status: 'Present' },
    { rollNo: '2024003', name: 'Charlie Brown', batch: 'BCA-1', status: 'Absent' },
    { rollNo: '2024004', name: 'Diana Prince', batch: 'BCA-1', status: 'Leave' },
    { rollNo: '2024005', name: 'Ethan Hunt', batch: 'BCA-1', status: 'Present' }
  ];
}