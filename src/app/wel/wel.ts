import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-wel',
  imports: [],
  templateUrl: './wel.html',
  styleUrl: './wel.css',
})
export class Wel {
  constructor(private router :Router) { }
  
   ngOnInit() {
     setTimeout(()=> {
       this.router.navigateByUrl('/home');
   },2000)
   
 }
}
