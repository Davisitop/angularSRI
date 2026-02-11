# 📚 Referencia Rápida de Código - Calculadora SRI

## 🎯 Componentes Principales

### 1. Modelo Gasto
```typescript
// app/models/gasto.ts
export interface Gasto {
  id: number;
  ruc: string;
  tipoGasto: string;
  valor: number;
  impuestoCalculado?: number;
}
```

### 2. Servicio GastoService
```typescript
// app/services/gasto.ts
@Injectable({ providedIn: 'root' })
export class GastoService {
  private gastosManuales: Gasto[] = [];

  constructor(private http: HttpClient) {}

  obtenerDatos(): Observable<Gasto[]> {
    return this.http.get<Gasto[]>('data/gastos.json').pipe(
      map(datos => [...datos, ...this.gastosManuales])
    );
  }

  agregarNuevoGasto(gasto: Gasto): void {
    this.gastosManuales.push(gasto);
  }

  eliminarGasto(id: number): void {
    this.gastosManuales = this.gastosManuales.filter(g => g.id !== id);
  }
}
```

---

## 🛠️ Formulario - Validaciones

### Validación de RUC
```typescript
validarRUC(ruc: string): boolean {
  // RUC ecuatoriano: exactamente 13 dígitos
  const rucRegex = /^\d{13}$/;
  return rucRegex.test(ruc);
}
```

### Validación Completa del Formulario
```typescript
validarFormulario(): boolean {
  this.mensajeError = '';

  if (!this.ruc || this.ruc.trim() === '') {
    this.mensajeError = 'El RUC es obligatorio.';
    return false;
  }

  if (!this.validarRUC(this.ruc)) {
    this.mensajeError = 'El RUC debe contener 13 dígitos válidos.';
    return false;
  }

  if (!this.valor || this.valor <= 0) {
    this.mensajeError = 'El valor debe ser mayor a cero.';
    return false;
  }

  if (!this.tipoGasto || this.tipoGasto === '') {
    this.mensajeError = 'Debe seleccionar un tipo de gasto.';
    return false;
  }

  return true;
}
```

### Envío de Datos con Validación
```typescript
enviarDatos(): void {
  if (!this.validarFormulario()) {
    this.mostrarMensaje = true;
    return;
  }

  const nuevoGasto: Gasto = {
    id: Math.floor(Math.random() * 10000),
    ruc: this.ruc,
    tipoGasto: this.tipoGasto,
    valor: this.valor,
    impuestoCalculado: this.valor * 0.12
  };

  this.gastoService.agregarNuevoGasto(nuevoGasto);
  
  // Limpiar formulario
  this.ruc = '';
  this.valor = 0;
  this.tipoGasto = '';
}
```

---

## 📊 Reporte - Cálculos

### Calcular Total de Gastos
```typescript
calcularTotal(): number {
  return this.gastos.reduce((total, gasto) => total + gasto.valor, 0);
}
```

### Calcular Impuesto Total (12%)
```typescript
calcularImpuestoTotal(): number {
  return this.gastos.reduce((total, gasto) => {
    const impuesto = gasto.impuestoCalculado || (gasto.valor * 0.12);
    return total + impuesto;
  }, 0);
}
```

### Obtener Color según Tipo de Gasto
```typescript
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
```

---

## 🎨 Bootstrap HTML - Ejemplos

### Navbar Completo
```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
  <div class="container">
    <a class="navbar-brand" routerLink="/">
      <i class="bi bi-calculator"></i> SRICalculadora
    </a>
    
    <button class="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span class="navbar-toggler-icon"></span>
    </button>
    
    <div class="collapse navbar-collapse" id="navbarNav">
      <div class="navbar-nav ms-auto">
        <a class="nav-link" routerLink="/" routerLinkActive="active">Inicio</a>
        <a class="nav-link" routerLink="/registro" routerLinkActive="active">Registro</a>
        <a class="nav-link" routerLink="/reporte" routerLinkActive="active">Reporte</a>
      </div>
    </div>
  </div>
</nav>
```

### Formulario Bootstrap
```html
<div class="mb-4">
  <label class="form-label fw-bold">RUC</label>
  <input 
    type="text" 
    class="form-control form-control-lg"
    [(ngModel)]="ruc"
    placeholder="Ej: 1712345678001"
    maxlength="13">
</div>

<div class="mb-4">
  <label class="form-label fw-bold">Valor</label>
  <div class="input-group input-group-lg">
    <span class="input-group-text">$</span>
    <input 
      type="number" 
      class="form-control"
      [(ngModel)]="valor"
      min="0"
      step="0.01">
  </div>
</div>

<div class="mb-4">
  <label class="form-label fw-bold">Tipo de Gasto</label>
  <select class="form-select form-select-lg" [(ngModel)]="tipoGasto">
    <option value="">Seleccione...</option>
    <option value="Vivienda">Vivienda</option>
    <option value="Salud">Salud</option>
    <option value="Alimentación">Alimentación</option>
  </select>
</div>
```

### Tabla Bootstrap
```html
<div class="table-responsive">
  <table class="table table-striped table-hover">
    <thead class="table-dark">
      <tr>
        <th>ID</th>
        <th>RUC</th>
        <th>Tipo Gasto</th>
        <th>Valor</th>
        <th>Impuesto</th>
      </tr>
    </thead>
    <tbody>
      <tr *ngFor="let gasto of gastos">
        <td><span class="badge bg-primary">{{ gasto.id }}</span></td>
        <td>{{ gasto.ruc }}</td>
        <td>
          <span [ngClass]="'badge ' + obtenerColorTipo(gasto.tipoGasto)">
            {{ gasto.tipoGasto }}
          </span>
        </td>
        <td>${{ gasto.valor.toFixed(2) }}</td>
        <td>${{ (gasto.impuestoCalculado || (gasto.valor * 0.12)).toFixed(2) }}</td>
      </tr>
    </tbody>
    <tfoot>
      <tr class="fw-bold">
        <td colspan="3">TOTAL</td>
        <td>${{ calcularTotal().toFixed(2) }}</td>
        <td>${{ calcularImpuestoTotal().toFixed(2) }}</td>
      </tr>
    </tfoot>
  </table>
</div>
```

### Alertas
```html
<!-- Error -->
<div *ngIf="mensajeError" class="alert alert-danger alert-dismissible">
  <i class="bi bi-exclamation-circle"></i> {{ mensajeError }}
  <button type="button" class="btn-close" (click)="mostrarMensaje = false"></button>
</div>

<!-- Éxito -->
<div *ngIf="mensajeExito" class="alert alert-success alert-dismissible">
  <i class="bi bi-check-circle"></i> {{ mensajeExito }}
</div>
```

### Cards
```html
<div class="card">
  <div class="card-header bg-primary text-white">
    <h5 class="mb-0">Título</h5>
  </div>
  <div class="card-body">
    <p>Contenido</p>
  </div>
  <div class="card-footer">
    <button class="btn btn-primary">Acción</button>
  </div>
</div>
```

---

## 🔍 Directivas Angular Usadas

### *ngIf
```html
<div *ngIf="gastos.length === 0" class="alert alert-info">
  No hay gastos registrados
</div>
```

### *ngFor
```html
<div *ngFor="let gasto of gastos; let i = index;">
  <span>{{ i + 1 }}. {{ gasto.tipoGasto }}</span>
</div>
```

### [ngClass]
```html
<span [ngClass]="{
  'bg-success': gasto.tipoGasto === 'Vivienda',
  'bg-danger': gasto.tipoGasto === 'Salud'
}">
  {{ gasto.tipoGasto }}
</span>
```

### [(ngModel)]
```html
<input [(ngModel)]="ruc" placeholder="RUC">
<!-- Vinculación bidireccional -->
```

### (click) / (ngSubmit)
```html
<button (click)="enviarDatos()">Guardar</button>
<form (ngSubmit)="enviarDatos()"></form>
```

### routerLink / routerLinkActive
```html
<a routerLink="/registro" routerLinkActive="active">Registro</a>
```

---

## 💾 LocalStorage - Implementación Futura

```typescript
// Guardar gastos en localStorage
guardarEnLocal(): void {
  localStorage.setItem('gastos', JSON.stringify(this.gastos));
}

// Cargar gastos desde localStorage
cargarDelLocal(): void {
  const datos = localStorage.getItem('gastos');
  if (datos) {
    this.gastos = JSON.parse(datos);
  }
}

// En ngOnInit
ngOnInit(): void {
  this.cargarDelLocal();
}
```

---

## 📐 Breakpoints Responsive CSS

```css
/* Desktop (por defecto) */
.elemento {
  font-size: 1rem;
  padding: 2rem;
}

/* Tablets */
@media (max-width: 768px) {
  .elemento {
    font-size: 0.95rem;
    padding: 1.5rem;
  }
}

/* Móviles */
@media (max-width: 480px) {
  .elemento {
    font-size: 0.9rem;
    padding: 1rem;
  }
}
```

---

## 🎨 Gradientes Bootstrap

```html
<!-- Gradiente personalizado -->
<div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
  Contenido
</div>
```

---

## 🚀 Comandos Útiles

```bash
# Crear componente
ng generate component components/mi-componente

# Crear servicio
ng generate service services/mi-servicio

# Servir en desarrollo
ng serve

# Construir para producción
ng build --configuration production

# Ejecutar tests
ng test

# Linter
ng lint
```

---

## 📖 Guía de Estilos

### Colores Disponibles
- `primary`: #667eea
- `secondary`: #764ba2
- `success`: #28a745
- `danger`: #dc3545
- `warning`: #ffc107
- `info`: #17a2b8

### Tamaños de Fuente
- `display-1` a `display-6`: Títulos grandes
- `h1` a `h6`: Encabezados
- `lead`: Párrafo destacado
- `small`: Texto pequeño

### Espaciado
- `m-1` a `m-5`: Margin
- `p-1` a `p-5`: Padding
- `mt-2`: Margin-top
- `mb-2`: Margin-bottom
- `ms-auto`: Margin-start (empuja a la derecha)

---

## ✅ Checklist de Desarrollo

- [x] Modelo de datos definido
- [x] Servicio creado y funcionando
- [x] Validaciones implementadas
- [x] Bootstrap integrado
- [x] Navbar completado
- [x] Home con información
- [x] Formulario con validación
- [x] Reporte con cálculos
- [x] Estilos responsive
- [x] Documentación completada

---

## 🐛 Debug Tips

### Ver datos en consola
```typescript
console.log('Gastos:', this.gastos);
```

### Verificar vinculación
```html
<!-- Mostrar valor en template -->
{{ gastos | json }}
```

### Breakpoint en Chrome DevTools
- F12 → Sources → Agregar breakpoint
- Ver valores de variables en la consola

---

## 📝 Notas Importantes

1. **RUC**: Siempre 13 dígitos numéricos
2. **Impuesto**: Se calcula al 12% del valor total
3. **Datos**: Se almacenan en memoria durante la sesión
4. **Responsive**: Probado en móvil, tablet y desktop
5. **Bootstrap**: Versión 5.3.0 (no 4)

---

**Última Actualización**: Enero 27, 2025
**Versión**: 1.0.0

