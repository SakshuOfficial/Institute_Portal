import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-leaves',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './leaves.component.html',
  styleUrls: ['./leaves.component.css']
})
export class LeavesComponent {
  activeTab: string = 'pending';
  
  leaves = [
    { id: 1, name: 'John Doe', type: 'Sick Leave', fromDate: '2026-04-20', toDate: '2026-04-22', reason: 'Fever and cold', status: 'Pending' },
    { id: 2, name: 'Jane Smith', type: 'Casual Leave', fromDate: '2026-04-25', toDate: '2026-04-26', reason: 'Family function', status: 'Approved' },
    { id: 3, name: 'Mike Johnson', type: 'Emergency Leave', fromDate: '2026-04-18', toDate: '2026-04-19', reason: 'Personal emergency', status: 'Rejected' }
  ];
  
  newLeave = {
    name: '',
    type: 'Sick Leave',
    fromDate: '',
    toDate: '',
    reason: '',
    status: 'Pending'
  };
  
  getFilteredLeaves() {
    return this.leaves.filter(leave => leave.status.toLowerCase() === this.activeTab);
  }
  
  approveLeave(leave: any) {
    leave.status = 'Approved';
  }
  
  rejectLeave(leave: any) {
    leave.status = 'Rejected';
  }
  
  submitLeave() {
    if (this.newLeave.name && this.newLeave.fromDate && this.newLeave.toDate) {
      this.leaves.push({ ...this.newLeave, id: this.leaves.length + 1 });
      this.newLeave = { name: '', type: 'Sick Leave', fromDate: '', toDate: '', reason: '', status: 'Pending' };
      this.activeTab = 'pending';
    }
  }
}