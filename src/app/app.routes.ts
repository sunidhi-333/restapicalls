import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Post } from './post/post';

 
export const routes: Routes = [
    {path: '',redirectTo:'home',pathMatch:'full'},
    {path: 'home',component:Home},
    {path: 'post',component:Post},
];