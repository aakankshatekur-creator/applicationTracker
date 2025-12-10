import { Component, OnInit } from '@angular/core';
import { Formresult } from '../formresult';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-jobstatus',
  imports: [CommonModule],
  templateUrl: './jobstatus.html',
  styleUrl: './jobstatus.css',
})
export class Jobstatus implements OnInit{
  interviewsScheduled: number = 0;
  pendingApplications: number = 0;
  upcomingInterviews: number = 0;
  rejectedApplications: number = 0;
  interviewQuestions: string[] = [];
  allQuestions: string[] = [];
  showQuestions: boolean = false;
  constructor( private jobform : Formresult) {}
  ngOnInit(){
   this.jobform.getApplications().subscribe(apps => {
      
      this.pendingApplications = apps.filter(app => app.status === 'Pending Interviews').length;
      this.interviewsScheduled = apps.filter(app => app.status ).length;
      this.upcomingInterviews = apps.filter(app => app.status === 'Upcoming Interviews').length;
     this.rejectedApplications = apps.filter(app => app.status === 'Rejected').length;
  });
}
questionsAsked(){
  this.jobform.getApplications().subscribe(apps => {
    this.allQuestions = apps.flatMap(app => app.questions );
    console.log('All Interview Questions Asked:', this.allQuestions);
    this.showQuestions = true;
  }
  )};

}



