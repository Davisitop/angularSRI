import { Component, OnInit } from '@angular/core';
import { GastoService } from '../../services/gasto';
import { Gasto } from '../../models/gasto';

@Component({
  selector: 'app-reporte',
  standalone: false,
  templateUrl: './reporte.html',
  styleUrl: './reporte.css'
})
export class Reporte implements OnInit {
  gastos: Gasto[] = [];

  constructor(private gastoService: GastoService) {}

  ngOnInit(): void {
    this.cargarReporte();
  }

  cargarReporte(): void {
    this.gastoService.obtenerDatos().subscribe({
      next: (data: Gasto[]) => {
        this.gastos = data;
        console.log('Gastos cargados:', this.gastos);
      },
      error: (err) => {
        console.error('Error al cargar reporte:', err);
        this.gastos = [];
      }
    });
  }

  calcularTotal(): number {
    return this.gastos.reduce((total, gasto) => total + gasto.valor, 0);
  }

  calcularImpuestoTotal(): number {
    return this.gastos.reduce((total, gasto) => {
      const impuesto = gasto.impuestoCalculado || (gasto.valor * 0.12);
      return total + impuesto;
    }, 0);
  }

  obtenerColorTipo(tipo: string): string {
    const colores: { [key: string]: string } = {
      'Vivienda': 'bg-success',
      'Salud': 'bg-danger',
      'Alimentación': 'bg-warning',
      'Educación': 'bg-info',
      'Transporte': 'bg-primary',
      'Servicios Básicos': 'bg-secondary'
    };
    return colores[tipo] || 'bg-secondary';
  }

  exportarReporte(): void {
    // Función para exportar datos (puedes expandirla más adelante)
    console.log('Exporting report...', this.gastos);
    alert('Funcionalidad de exportación próximamente disponible');
  }

  imprimir(): void {
    // Función para imprimir o generar PDF
    window.print();
  }
}
