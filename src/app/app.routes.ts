import { Routes } from '@angular/router';
import { Wel } from './wel/wel';
import { Homepage } from './homepage/homepage';

export const routes: Routes = [
    {
        path:"",
        redirectTo:"wel",
        pathMatch:"full"
    },
    {
        path:"wel",
        component: Wel
    },
    {
        path:'home',
        component:Homepage
    }
];
