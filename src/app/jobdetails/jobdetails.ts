import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Formresult, JobApplication } from '../formresult';

@Component({
  selector: 'app-jobdetails',
  imports: [CommonModule],
  templateUrl: './jobdetails.html',
  styleUrl: './jobdetails.css',
})
export class Jobdetails implements OnInit {

  applications: JobApplication[] = [];

  constructor(private jobService: Formresult) {}

  ngOnInit(): void {
    this.jobService.getApplications().subscribe(apps => {
      this.applications = apps;
      console.log('Applications list in jobdetails:', this.applications);
    });
  }
  onDelete(index:number) {
    this.jobService.deleteApplication(index);
}
  onEdit(index:number) {
    console.log('Editing application at index:', index);
    this.jobService.startedit(index);
}

}

