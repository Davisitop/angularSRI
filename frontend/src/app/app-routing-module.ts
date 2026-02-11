import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router'; 
import { Informacion } from './components/informacion/informacion';
import { FormularioComponent } from './components/formulario/formulario';
import { Reporte } from './components/reporte/reporte';

export const routes: Routes = [
  { path: 'informacion', component: Informacion },
  { path: 'registro', component: FormularioComponent },
  { path: 'reporte', component: Reporte },
  { path: '', redirectTo: '/informacion', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }