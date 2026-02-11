import { Component, OnInit } from '@angular/core';
import { GastoService } from '../../services/gasto'; // Verifica la ruta
import { Gasto } from '../../models/gasto';

@Component({
  selector: 'app-formulario',
  standalone: false,
  templateUrl: './formulario.html',
  styleUrl: './formulario.css'
})
export class FormularioComponent implements OnInit {
  ruc: string = '';
  valor: number = 0;
  tipoGasto: string = '';
  
  mensajeError: string = '';
  mensajeExito: string = '';
  mostrarMensaje: boolean = false;

  // Deben coincidir con el 'enum' de tu modelo en el Backend
  tiposGasto = [
    { valor: 'Vivienda', etiqueta: 'Vivienda' },
    { valor: 'Salud', etiqueta: 'Salud' },
    { valor: 'Educación', etiqueta: 'Educación' }
    // Nota: 'Alimentación' y otros deben estar en el enum de Factura.js o darán error 400
  ];

  constructor(private gastoService: GastoService) {}

  ngOnInit(): void {}

  validarRUC(ruc: string): boolean {
    return /^\d{13}$/.test(ruc);
  }

  validarFormulario(): boolean {
    this.mensajeError = '';
    this.mensajeExito = '';

    if (!this.ruc || !this.validarRUC(this.ruc)) {
      this.mensajeError = 'El RUC debe contener 13 dígitos válidos.';
      return false;
    }
    if (!this.valor || this.valor <= 0) {
      this.mensajeError = 'El valor debe ser mayor a cero.';
      return false;
    }
    if (!this.tipoGasto) {
      this.mensajeError = 'Debe seleccionar un tipo de gasto.';
      return false;
    }
    return true;
  }

  enviarDatos(): void {
    if (!this.validarFormulario()) {
      this.mostrarMensaje = true;
      return;
    }

    const nuevoGasto: Gasto = {
      id: 0, 
      ruc: this.ruc,
      tipoGasto: this.tipoGasto,
      valor: this.valor,
      impuestoCalculado: 0 
    };

    this.gastoService.agregarNuevoGasto(nuevoGasto).subscribe({
      next: (res) => {
        this.mensajeExito = `✓ Factura de $${this.valor} guardada en MongoDB Atlas.`;
        this.mensajeError = '';
        this.mostrarMensaje = true;
        
        // Limpiar campos
        this.ruc = '';
        this.valor = 0;
        this.tipoGasto = '';

        setTimeout(() => this.mostrarMensaje = false, 4000);
      },
      error: (err) => {
        console.error('Error AWS/Mongo:', err);
        this.mensajeError = 'Error: ' + (err.error.message || 'El servidor no responde');
        this.mensajeExito = '';
        this.mostrarMensaje = true;
      }
    });
  }
}