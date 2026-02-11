# Guía de Implementación - Calculadora SRI

## 📋 Descripción General

Esta es una aplicación **SPA (Single Page Application)** desarrollada con **Angular 21** y **Bootstrap 5** para gestionar y calcular el Impuesto a la Renta según la normativa del SRI (Servicio de Rentas Internas del Ecuador).

## 🎯 Características Implementadas

### ✅ Componente Navbar (Menu)
- Barra de navegación profesional con Bootstrap 5
- Enlaces a: Inicio, Información, Registro y Reporte
- Uso de `routerLink` y `routerLinkActive` para resaltar la ruta actual
- Diseño responsive con toggle para móviles
- Iconos de Bootstrap Icons para mejor UX

### ✅ Componente Home (Información)
- **Banner Hero**: Título principal con descripción y CTA
- **Sección Informativa**: Explicación del Impuesto a la Renta
- **Lista de Gastos Deducibles**: Tabla con gastos registrados
- **Botón de Eliminar**: Para cada gasto registrado (Práctica 07)
- **Resumen**: Total de gastos y cantidad de registros

### ✅ Componente Formulario (Registro)
- **Campo RUC**: Validación de 13 dígitos
- **Campo Valor**: Input numérico con símbolo de dólar
- **Select Tipo de Gasto**: Opciones: Vivienda, Salud, Alimentación, Educación, Transporte, Servicios Básicos
- **Validación Completa**: 
  - RUC requerido y válido
  - Valor > 0
  - Tipo de gasto seleccionado
- **Mensajes de Error/Éxito**: Alertas visuales
- **Vista Previa**: De los datos ingresados

### ✅ Componente Reporte
- **Tabla Bootstrap Striped**: Con todas las facturas registradas
- **Columnas**: ID, RUC, Tipo de Gasto, Valor, Impuesto Calculado
- **Tarjetas de Resumen**: Total registros, total gastos, total impuesto
- **Cálculo Automático**: De impuestos (12% sobre el total)
- **Botón Exportar**: Para futuras funcionalidades

### ✅ Estilos Global
- **Bootstrap 5**: CDN con última versión
- **Bootstrap Icons**: Para iconografía profesional
- **Responsive Design**: Mobile-first approach
- **Colores Profesionales**: Gradientes azul-púrpura
- **Animaciones Suaves**: Transiciones CSS

## 📦 Estructura del Proyecto

```
frontend/
├── src/
│   ├── index.html                 # HTML principal con Bootstrap
│   ├── styles.css                 # Estilos globales
│   ├── main.ts                    # Punto de entrada
│   └── app/
│       ├── app.ts                 # Componente raíz
│       ├── app.html               # Template raíz
│       ├── app.css                # Estilos globales
│       ├── app-module.ts          # Módulo principal
│       ├── app-routing-module.ts  # Configuración de rutas
│       ├── models/
│       │   └── gasto.ts           # Interfaz Gasto
│       ├── services/
│       │   └── gasto.ts           # Servicio para gestionar gastos
│       └── components/
│           ├── menu/              # Navbar
│           ├── home/              # Página inicio
│           ├── formulario/        # Formulario registro
│           ├── informacion/       # Información adicional
│           └── reporte/           # Tabla de gastos
├── public/
│   └── data/
│       └── gastos.json            # Datos iniciales
└── package.json                   # Dependencias

```

## 🚀 Cómo Ejecutar

### Prerrequisitos
- Node.js v18+
- npm o yarn
- Angular CLI 21

### Instalación

```bash
# Navegar a la carpeta del proyecto
cd c:\Users\USER\Desktop\Practica01\frontend

# Instalar dependencias
npm install

# Servir en desarrollo
npm start
```

La aplicación estará disponible en `http://localhost:4200`

## 📝 Cómo Usar la Aplicación

### 1. **Registrar Gastos**
   - Ir a la sección "Registro" en el navbar
   - Ingresar RUC válido (13 dígitos)
   - Ingrese el valor de la factura en dólares
   - Seleccione el tipo de gasto de la lista
   - Click en "Agregar Gasto"

### 2. **Ver Gastos Registrados**
   - La página "Inicio" muestra todos los gastos deducibles
   - Visualiza el total de gastos y cantidad de registros
   - Puedes eliminar gastos individuales

### 3. **Ver Reporte**
   - La sección "Reporte" muestra una tabla completa
   - Incluye cálculo automático del impuesto (12%)
   - Tarjetas resumen con totales

## 🔧 Validaciones Implementadas

### RUC
- Debe tener exactamente 13 dígitos
- Solo números
- Requerido

### Valor de Factura
- Debe ser mayor a 0
- Acepta decimales
- Requerido

### Tipo de Gasto
- Debe estar seleccionado
- Opciones predefinidas por la normativa SRI
- Requerido

## 💾 Persistencia de Datos

La aplicación guarda los datos en la **memoria del navegador** durante la sesión:
- Los gastos se mantienen si cambias de pestaña
- Se pierden al cerrar el navegador (puedes implementar localStorage para persistencia)
- Los datos iniciales se cargan desde `public/data/gastos.json`

## 📱 Responsive Design

La aplicación es **100% responsive** y se adapta a:
- 📱 Móviles (< 480px)
- 📱 Tablets (480px - 768px)
- 💻 Laptops (> 768px)

## 🎨 Paleta de Colores

- **Primario**: #667eea (Azul)
- **Secundario**: #764ba2 (Púrpura)
- **Éxito**: #28a745 (Verde)
- **Error**: #dc3545 (Rojo)
- **Advertencia**: #ffc107 (Amarillo)
- **Info**: #17a2b8 (Cian)

## 📚 Librerías Utilizadas

- **@angular/core**: ^21.0.0
- **@angular/forms**: ^21.0.0
- **@angular/router**: ^21.0.0
- **Bootstrap**: 5.3.0 (CDN)
- **Bootstrap Icons**: 1.11.3 (CDN)

## 🔄 Flujo de Datos

```
Formulario (Entrada)
    ↓
[Validación]
    ↓
GastoService.agregarNuevoGasto()
    ↓
Almacenamiento en Memoria
    ↓
Home / Reporte (Visualización)
    ↓
Tabla con Cálculos
```

## 🐛 Solución de Problemas

### El formulario no valida
- Verifica que todos los campos tengan la clase `form-control`
- Asegúrate de que `FormsModule` está importado en el módulo

### Los estilos no aplican
- Limpia el caché: `Ctrl+Shift+Delete`
- Reconstruye: `ng build --configuration development`
- Verifica que Bootstrap CDN esté cargado en index.html

### Los datos no se guardan entre sesiones
- Es normal, usa `localStorage` para implementar persistencia permanente
- Ejemplo:
  ```typescript
  localStorage.setItem('gastos', JSON.stringify(this.gastos));
  ```

## 📖 Próximas Mejoras

- [ ] Exportación a PDF
- [ ] Gráficos de gastos por categoría
- [ ] Cálculo de impuestos por tramos
- [ ] Autenticación de usuarios
- [ ] Base de datos backend

## ✨ Notas Importantes

1. **Modelo de Datos Actualizado**: El interfaz `Gasto` ahora incluye RUC, tipoGasto, valor e impuestoCalculado

2. **Servicio Mejorado**: `GastoService` ahora maneja eliminación de gastos y conversión de formatos

3. **Bootstrap 5**: Se utilizó Bootstrap 5 (no 4) para componentes más modernos

4. **TypeScript Strict**: La aplicación usa TypeScript en modo estricto

## 📞 Soporte

Para dudas sobre Angular 21, visita:
- [Angular Documentation](https://angular.io/docs)
- [Bootstrap 5 Docs](https://getbootstrap.com/docs/5.3/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)

---

**Última actualización**: Enero 2025
**Versión**: 1.0.0
**Autor**: Desarrollador Expert en Angular
