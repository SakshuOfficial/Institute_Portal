import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';

@Component({
  selector: 'app-video-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './video-upload.component.html',
  styleUrls: ['./video-upload.component.css']
})
export class VideoUploadComponent {
  videoUrl: SafeResourceUrl | null = null;
  
  newVideo = {
    link: '',
    title: '',
    description: '',
    uploadDate: '',
    status: 'Pending'
  };
  
  videos = [
    { link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Introduction to English Speaking', description: 'Basic English conversation practice', uploadDate: '2026-04-15', status: 'Approved' },
    { link: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', title: 'Daily Routine in English', description: 'Talking about daily activities', uploadDate: '2026-04-14', status: 'Approved' }
  ];
  
  constructor(private sanitizer: DomSanitizer) {}
  
  previewVideo() {
    if (this.newVideo.link) {
      let videoId = this.extractVideoId(this.newVideo.link);
      if (videoId) {
        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube.com/embed/${videoId}`);
      }
    }
  }
  
  extractVideoId(url: string): string | null {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  }
  
  uploadVideo() {
    if (this.newVideo.link && this.newVideo.title) {
      this.videos.unshift({
        ...this.newVideo,
        uploadDate: new Date().toISOString().split('T')[0],
        status: 'Pending Review'
      });
      this.newVideo = { link: '', title: '', description: '', uploadDate: '', status: 'Pending' };
      this.videoUrl = null;
      alert('Video link submitted successfully!');
    } else {
      alert('Please fill all required fields');
    }
  }
}