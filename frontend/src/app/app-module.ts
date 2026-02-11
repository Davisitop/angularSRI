import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms'; 
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing-module'; 

import { App } from './app';
import { Informacion } from './components/informacion/informacion';
import { FormularioComponent } from './components/formulario/formulario';
import { Menu } from './components/menu/menu';
import { Reporte } from './components/reporte/reporte';
import { Home } from './components/home/home';

@NgModule({
  declarations: [
    App,
    Informacion,
    FormularioComponent, // Aquí ya no dará error porque standalone es false
    Menu,
    Reporte,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }