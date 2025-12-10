import { Component } from '@angular/core';
import { Heading } from "../heading/heading";
import { Jobdetails } from "../jobdetails/jobdetails";
import { Jobstatus } from "../jobstatus/jobstatus";

@Component({
  selector: 'app-homepage',
  imports: [Heading, Jobdetails, Jobstatus],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class Homepage {

}
