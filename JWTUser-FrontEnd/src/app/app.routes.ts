import { RouterModule, Routes } from '@angular/router';
import { Login } from './pages/login/login'
import { Register } from './pages/register/register'
import { Home } from './pages/home/home'
import { NgModule } from '@angular/core';

export const routes: Routes = [
    {path: '', component: Login},
    { path: 'register', component: Register },
    { path: 'home', component: Home },
    { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule { }
