import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path:"",
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
    title: "Home page",
  },
  {
    path:"about",
    loadComponent: () => import('./components/about/about').then((m) => m.About),
    title:"About page"
  },
  {
    path:"contact",
    loadComponent: () => import('./components/contact/contact').then((m) => m.Contact),
    title: "Contact page",
  },
];
