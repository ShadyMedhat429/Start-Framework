import { About } from './components/about/about';
import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';

export const routes: Routes = [
    {path:"home",component:Home , title:'Home'},
    {path:"about",component:About , title:'About'},
    {path:"portfolio",component:Portfolio , title:'Portfolio'},
    {path:"contact",component:Contact , title:'Contact'},
    {path:"**",component:Home , title:'Home'}
];
