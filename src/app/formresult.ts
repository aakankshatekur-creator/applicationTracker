import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { BehaviorSubject } from 'rxjs/internal/BehaviorSubject';
export interface JobApplication {
  companyName: string;
  jobTitle: string;
  jobType: string;
  status: string;
  dateApplied: string;
  questions: string;
  feedback: string;
}

@Injectable({
  providedIn: 'root',
})

export class Formresult {
  private stoargeKey = 'jobApplications';
  constructor() {
    const storedApplications = localStorage.getItem(this.stoargeKey);
    if (storedApplications) {
      this.applications = JSON.parse(storedApplications);
      this.jobForm.next(this.applications);
    }
  }

  private applications: JobApplication[] = [];
  private jobForm =new BehaviorSubject<any>([]);
  private editingApplication= new BehaviorSubject<{index:number, app:JobApplication}  | null>(null);

  addApplication(application: JobApplication) {
    this.applications.push(application);
    this.jobForm.next(this.applications);
    localStorage.setItem(this.stoargeKey, JSON.stringify(this.applications));
  }

  getApplications(): Observable<JobApplication[]> {
    return this.jobForm.asObservable();
  } 
  deleteApplication(index: number) {
    this.applications.splice(index, 1);
    this.jobForm.next(this.applications);
    localStorage.setItem(this.stoargeKey, JSON.stringify(this.applications));
  }
 startedit(index:number){
  this.editingApplication.next({index, app:this.applications[index]});
}
  getEditingApplication():Observable<{index:number, app:JobApplication}  | null>{
    return this.editingApplication.asObservable();
}
updateapplication(index:number, updatedApp:JobApplication){
  this.applications[index]=updatedApp;
  this.updateAll();
}
private updateAll(){
  this.jobForm.next(this.applications);
  localStorage.setItem(this.stoargeKey, JSON.stringify(this.applications));
}
}