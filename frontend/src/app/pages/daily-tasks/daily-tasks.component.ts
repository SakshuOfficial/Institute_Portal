import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-daily-tasks',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './daily-tasks.component.html',
  styleUrls: ['./daily-tasks.component.css']
})
export class DailyTasksComponent {
  newTaskTitle: string = '';
  
  tasks = [
    { id: 1, title: 'Complete Angular module', assignedTo: 'John Doe', dueDate: '2026-04-20', completed: false },
    { id: 2, title: 'Prepare attendance report', assignedTo: 'Jane Smith', dueDate: '2026-04-21', completed: true },
    { id: 3, title: 'Upload daily video', assignedTo: 'Mike Johnson', dueDate: '2026-04-19', completed: false }
  ];
  
  addTask() {
    if (this.newTaskTitle.trim()) {
      this.tasks.push({
        id: this.tasks.length + 1,
        title: this.newTaskTitle,
        assignedTo: 'Current User',
        dueDate: new Date().toISOString().split('T')[0],
        completed: false
      });
      this.newTaskTitle = '';
    }
  }
  
  deleteTask(task: any) {
    this.tasks = this.tasks.filter(t => t.id !== task.id);
  }
  
  updateTaskStatus(task: any) {
    // Status updated via checkbox binding
  }
  
  getCompletedCount(): number {
    return this.tasks.filter(t => t.completed).length;
  }
  
  getPendingCount(): number {
    return this.tasks.filter(t => !t.completed).length;
  }
  
  getCompletionRate(): number {
    if (this.tasks.length === 0) return 0;
    return Math.round((this.getCompletedCount() / this.tasks.length) * 100);
  }
}