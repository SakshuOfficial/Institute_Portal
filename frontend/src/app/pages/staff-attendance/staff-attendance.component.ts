import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-staff-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './staff-attendance.component.html',
  styleUrls: ['./staff-attendance.component.css']
})
export class StaffAttendanceComponent {
  selectedDate: string = new Date().toISOString().split('T')[0];
  
  staffList = [
    { id: 'STF001', name: 'Dr. Smith Johnson', department: 'Computer Science', status: 'Present' },
    { id: 'STF002', name: 'Prof. Sarah Williams', department: 'Mathematics', status: 'Present' },
    { id: 'STF003', name: 'Dr. Michael Brown', department: 'Physics', status: 'Late' },
    { id: 'STF004', name: 'Prof. Emily Davis', department: 'English', status: 'Absent' },
    { id: 'STF005', name: 'Dr. James Wilson', department: 'Chemistry', status: 'Present' }
  ];
}