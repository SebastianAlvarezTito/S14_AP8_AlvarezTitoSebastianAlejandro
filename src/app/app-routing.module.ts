import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { EquiposComponent } from './pages/equipos/equipos.component';
import { GruposComponent } from './pages/grupos/grupos.component';
import { PartidosComponent } from './pages/partidos/partidos.component';
import { ContactoComponent } from './pages/contacto/contacto.component';
import { LoginComponent } from './pages/login/login.component';
import { AuthGuard } from './guards/auth.guard';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { 
    path: 'home', 
    component: HomeComponent, 
    canActivate: [AuthGuard] 
  },
  { 
    path: 'equipos', 
    component: EquiposComponent, 
    canActivate: [AuthGuard] 
  },
  { 
    path: 'grupos', 
    component: GruposComponent, 
    canActivate: [AuthGuard] 
  },
  { 
    path: 'partidos', 
    component: PartidosComponent, 
    canActivate: [AuthGuard] 
  },
  { 
    path: 'contacto', 
    component: ContactoComponent, 
    canActivate: [AuthGuard] 
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }