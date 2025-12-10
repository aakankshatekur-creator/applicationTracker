import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Formresult } from '../formresult';
@Component({
  selector: 'app-heading',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './heading.html',
  styleUrl: './heading.css',
})
export class Heading implements OnInit {
  jobForm!: FormGroup ;
  showForm: boolean = false;
  constructor(private fb:FormBuilder , private jobForms: Formresult) {}
  isEditMode:boolean=false;
  editIndex:number | null=null;
  result:any=[];
  ngOnInit() {
   this.jobForm = this.fb.group({
      companyName: ['', Validators.required],
      jobTitle: ['', Validators.required],
      jobType: ['', Validators.required],
      status: [''],
      dateApplied: ['', Validators.required],
      questions: [''],
      feedback: ['']
    });
    this.jobForms.getEditingApplication().subscribe(editData=>{
      if(editData){
        this.isEditMode=true;
        this.editIndex=editData.index;
        this.jobForm.patchValue(editData.app);
        this.openForm();
      }
    });
  }
    
  openForm(){
    this.showForm = true;
  }
  closeForm(){
    this.showForm = false;
  }
  onSubmit(){
    if(this.isEditMode && this.editIndex !== null){
      this.jobForms.updateapplication(this.editIndex, this.jobForm.value);
    }else{
      this.jobForms.addApplication(this.jobForm.value);
    }

    this.jobForms.addApplication(this.jobForm.value);
    this.jobForm.reset();
    this.closeForm();
    
    }
}

