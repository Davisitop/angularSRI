# 🔄 FLUJOS Y DIAGRAMAS

## 1. FLUJO DE DATOS COMPLETO

```
┌─────────────────────────────────────────────────────────────┐
│                    USUARIO EN NAVEGADOR                      │
│               http://localhost:4200                          │
└──────────────────────────┬──────────────────────────────────┘
                           │
                    ┌──────▼──────┐
                    │  FRONTEND   │
                    │  (Angular)  │
                    └──────┬──────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
    ┌───▼────┐      ┌──────▼────┐      ┌─────▼──┐
    │  Home  │      │ Información│      │ Menú   │
    └────────┘      └────────────┘      └────────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
        ┌──────────────────┼──────────────────┐
        │                  │                  │
    ┌───▼──────────┐   ┌──▼────────┐   ┌─────▼──────┐
    │ Registro     │   │ Reporte   │   │ Otros      │
    │ (Formulario) │   │ (Tabla)   │   │            │
    └───┬──────────┘   └─────┬────┘   └────────────┘
        │                    │
        │ HTTP POST          │ HTTP GET
        │ /api/facturas      │ /api/facturas
        │                    │
        └────────┬───────────┘
                 │
    ┌────────────▼────────────┐
    │   EXPRESS API SERVER    │
    │   :3000                 │
    │  ┌──────────────────┐   │
    │  │  controllers/    │   │
    │  │  routes/         │   │
    │  │  middleware/     │   │
    │  └──────────────────┘   │
    └────────────┬────────────┘
                 │
                 │ Mongoose
                 │
    ┌────────────▼────────────────┐
    │  MONGODB (ATLAS)            │
    │  ┌──────────────────────┐   │
    │  │  Collection:         │   │
    │  │  facturas            │   │
    │  │                      │   │
    │  │ Documentos:          │   │
    │  │ - ruc                │   │
    │  │ - valor              │   │
    │  │ - impuesto           │   │
    │  │ - baseImponible      │   │
    │  │ - gasto              │   │
    │  │ - createdAt          │   │
    │  └──────────────────────┘   │
    └─────────────────────────────┘
```

---

## 2. FLUJO DE CREAR FACTURA

```
USUARIO ABRE FORMULARIO
        │
        ▼
USUARIO INGRESA DATOS
├─ RUC: 1234567890123
├─ Valor: 500
└─ Tipo: Vivienda
        │
        ▼
VALIDACIÓN EN FRONTEND ✓
├─ RUC tiene 13 dígitos?
├─ Valor > 0?
└─ Tipo válido?
        │
        ▼
ENVIAR POST a /api/facturas
{
  "ruc": "1234567890123",
  "valor": 500,
  "gasto": "Vivienda"
}
        │
        ▼
BACKEND RECIBE (Express)
        │
        ▼
VALIDACIÓN EN BACKEND ✓
├─ RUC regex válido?
├─ Valor number positivo?
└─ Tipo en enum?
        │
        ▼
CÁLCULOS AUTOMÁTICOS
├─ baseImponible = valor (500)
└─ impuesto = valor × 0.12 (60)
        │
        ▼
GUARDAR EN MONGODB
{
  "ruc": "1234567890123",
  "valor": 500,
  "baseImponible": 500,
  "impuesto": 60,
  "gasto": "Vivienda",
  "createdAt": "2024-01-15T10:30:00Z"
}
        │
        ▼
RESPUESTA AL FRONTEND
{
  "success": true,
  "message": "Factura creada exitosamente",
  "data": {...}
}
        │
        ▼
FRONTEND MUESTRA CONFIRMACIÓN
"✓ Factura registrada exitosamente"
        │
        ▼
RECARGAR LISTA DE GASTOS
GET /api/facturas
        │
        ▼
MOSTRAR EN TABLA (Reporte)
├─ Nueva factura visible
└─ Totales actualizados
```

---

## 3. FLUJO DE OBTENER REPORTES

```
USUARIO ABRE TAB "REPORTE"
        │
        ▼
CARGAR COMPONENTE
        │
        ▼
ENVIAR GET /api/facturas
        │
        ▼
BACKEND BUSCA EN MONGODB
├─ Encuentra todas las facturas
└─ Calcula totales
        │
        ▼
RESPUESTA CON DATOS
{
  "success": true,
  "data": [
    {
      "ruc": "1111111111111",
      "valor": 500,
      "impuesto": 60,
      "gasto": "Vivienda"
    },
    {
      "ruc": "2222222222222",
      "valor": 200,
      "impuesto": 24,
      "gasto": "Salud"
    }
  ],
  "totalRegistros": 2,
  "totalBase": 700,
  "totalImpuesto": 84
}
        │
        ▼
FRONTEND PROCESA DATOS
        │
        ▼
RENDERIZA TABLA
┌─────────────────────────────────────┐
│ RUC          │ Tipo    │ Valor │    │
├─────────────────────────────────────┤
│ 1111111111111│ Vivienda│ $500  │ $60│
│ 2222222222222│ Salud   │ $200  │ $24│
├─────────────────────────────────────┤
│ TOTAL                  │ $700  │$84 │
└─────────────────────────────────────┘
        │
        ▼
USUARIO VE REPORTE COMPLETO
```

---

## 4. FLUJO DE ELIMINAR FACTURA

```
USUARIO EN TAB "REPORTE"
        │
        ▼
USUARIO PRESIONA BOTÓN ELIMINAR
        │
        ▼
CONFIRMACIÓN: ¿Estás seguro?
        │
        ├─ NO → CANCELAR
        │
        └─ SÍ
          │
          ▼
ENVIAR DELETE /api/facturas/[ID]
        │
        ▼
BACKEND VALIDA ID
├─ ¿ID válido de MongoDB?
└─ ¿Existe la factura?
        │
        ▼
ELIMINAR DE MONGODB
        │
        ▼
RESPUESTA
{
  "success": true,
  "message": "Factura eliminada exitosamente"
}
        │
        ▼
FRONTEND RECARGA TABLA
GET /api/facturas
        │
        ▼
TABLA SE ACTUALIZA
(factura eliminada ya no aparece)
```

---

## 5. ÁRBOL DE COMPONENTES ANGULAR

```
AppComponent (app.ts)
│
├─ Menu (menu.ts) ← BARRA DE NAVEGACIÓN
│  ├─ navbar.brand
│  ├─ nav.nav-btn
│  ├─ nav.nav-btn
│  └─ nav.nav-btn
│
└─ Router (app-routing-module.ts)
   │
   ├─ Route: ""
   │  └─ Home (home.ts)
   │     └─ hero-section
   │        └─ deducibles-table
   │
   ├─ Route: "informacion"
   │  └─ Informacion (informacion.ts)
   │     └─ row (CSS Grid 3 cols)
   │        ├─ tarjeta
   │        ├─ tarjeta
   │        └─ tarjeta
   │
   ├─ Route: "registro"
   │  └─ Formulario (formulario.ts)
   │     ├─ form-group (RUC)
   │     ├─ form-group (Valor)
   │     ├─ form-group (Tipo)
   │     └─ button (Agregar)
   │
   └─ Route: "reporte"
      └─ Reporte (reporte.ts)
         ├─ KPI-card (Total Registros)
         ├─ KPI-card (Total Base)
         ├─ KPI-card (Total Impuesto)
         └─ table
            ├─ thead
            └─ tbody (rows dinámicas)
```

---

## 6. ESTRUCTURA DE CARPETAS BACKEND

```
backend/
│
├─ server.js ← PUNTO DE ENTRADA
│  ├─ Carga .env
│  ├─ Crea Express app
│  ├─ Conecta MongoDB
│  ├─ Define middleware
│  ├─ Define rutas
│  └─ Escucha en puerto 3000
│
├─ config/
│  └─ database.js
│     └─ connectDB() → mongoose.connect()
│
├─ models/
│  └─ Factura.js ← SCHEMA
│     ├─ ruc: String
│     ├─ valor: Number
│     ├─ impuesto: Number (auto-calculado)
│     ├─ baseImponible: Number
│     ├─ gasto: String
│     ├─ descripcion: String
│     └─ Pre-save hook (calcula impuesto)
│
├─ controllers/
│  └─ facturasController.js ← LÓGICA DE NEGOCIO
│     ├─ crearFactura(req, res)
│     ├─ obtenerFacturas(req, res)
│     ├─ obtenerFacturaPorId(req, res)
│     ├─ obtenerFacturasPorGasto(req, res)
│     ├─ actualizarFactura(req, res)
│     └─ eliminarFactura(req, res)
│
├─ routes/
│  └─ facturas.js ← MAPEO DE RUTAS
│     ├─ POST / → crearFactura
│     ├─ GET / → obtenerFacturas
│     ├─ GET /:id → obtenerFacturaPorId
│     ├─ GET /gasto/:tipo → obtenerFacturasPorGasto
│     ├─ PUT /:id → actualizarFactura
│     └─ DELETE /:id → eliminarFactura
│
├─ middleware/
│  └─ errorHandler.js ← MANEJO GLOBAL DE ERRORES
│     └─ (err, req, res, next) → JSON error
│
├─ package.json ← DEPENDENCIAS
├─ .env.example ← PLANTILLA CONFIG
├─ .gitignore ← GITIGNORE
│
└─ DOCUMENTACIÓN/
   ├─ README.md
   ├─ INICIO_RAPIDO.md
   ├─ AWS_DEPLOYMENT.md
   ├─ RESUMEN.md
   ├─ INTEGRACION_ANGULAR.md
   ├─ PRUEBAS_API.md
   ├─ PRODUCCION_CHECKLIST.md
   └─ RESUMEN_FINAL.md
```

---

## 7. FLUJO DE ERRORES

```
USUARIO LLENA FORMULARIO MAL
└─ Ejemplo: RUC "123" (solo 3 dígitos)
        │
        ▼
VALIDACIÓN FRONTEND
└─ Angular valida regex
        │
        ├─ VÁLIDO → Envía POST
        │
        └─ INVÁLIDO
           │
           ▼
        MOSTRAR MENSAJE
        "RUC debe tener 13 dígitos"
           │
           ▼
        USUARIO CORRIGE
           │
           ▼
        VUELVE A INTENTAR ✓
```

---

## 8. CICLO DE VIDA DE UNA FACTURA

```
CREACIÓN
  ↓
{ _id, ruc, valor, impuesto, gasto, createdAt, updatedAt }
  ↓
┌────────────────────────────┐
│  ALMACENADA EN MONGODB     │
│  Búsquedas rápidas por:    │
│  - _id                     │
│  - ruc                     │
│  - gasto                   │
│  - createdAt               │
└────────────────────────────┘
  ↓
LECTURA
  ├─ GET /api/facturas
  ├─ GET /api/facturas/:id
  └─ GET /api/facturas/gasto/:tipo
  ↓
ACTUALIZACIÓN
  └─ PUT /api/facturas/:id
      └─ Recalcula impuesto si cambia valor
  ↓
ELIMINACIÓN
  └─ DELETE /api/facturas/:id
      └─ Elimina documento completamente
```

---

## 9. VALIDACIÓN CASCADE

```
DATO INGRESADO
    │
    ├─ Validación Frontend (TypeScript)
    │  ├─ Type checking
    │  ├─ Regex validation
    │  └─ Range validation
    │
    ├─ Validación Network
    │  └─ CORS check
    │
    └─ Validación Backend (Express)
       ├─ express-validator
       ├─ Mongoose schema validation
       ├─ Business logic validation
       │  ├─ RUC existe?
       │  ├─ Valor duplicado?
       │  └─ Etc.
       │
       └─ Si todo OK → Guardar en MongoDB
          Si error → Retornar JSON error
```

---

## 10. DESPLIEGUE A AWS

```
CÓDIGO LOCAL
    │
    ├─ Backend
    │  └─ npm build/optimize
    │
    ├─ Frontend
    │  └─ ng build --prod
    │
    └─ Subir a GitHub
       │
       ▼
AWS EC2 INSTANCE
│
├─ SSH SSH to instance
├─ git clone repository
├─ npm install
├─ npm start (con PM2)
│
└─ NGINX (Reverse Proxy)
   │
   └─ redirige :80 → :3000
      redirige :443 → :3000 (HTTPS)
│
▼
MONGODB ATLAS
│
└─ Connection string en AWS

```

---

## 11. FLUJO DE TESTING

```
ESCENARIO 1: CREAR FACTURA VÁLIDA
  1. POST /api/facturas
  2. Esperado: 200 OK
  3. Resultado: Factura en BD
  4. Verificar: impuesto = valor × 0.12 ✓

ESCENARIO 2: CREAR FACTURA INVÁLIDA
  1. POST /api/facturas con RUC "123"
  2. Esperado: 400 Bad Request
  3. Resultado: Mensaje de error ✓

ESCENARIO 3: OBTENER TODAS
  1. GET /api/facturas
  2. Esperado: 200 OK con array
  3. Resultado: Array con N facturas ✓

ESCENARIO 4: OBTENER POR TIPO
  1. GET /api/facturas/gasto/Vivienda
  2. Esperado: 200 OK
  3. Resultado: Solo facturas de Vivienda ✓

ESCENARIO 5: ACTUALIZAR
  1. PUT /api/facturas/:id con nuevo valor
  2. Esperado: 200 OK
  3. Resultado: Impuesto recalculado ✓

ESCENARIO 6: ELIMINAR
  1. DELETE /api/facturas/:id
  2. Esperado: 200 OK
  3. Resultado: Documento eliminado ✓
```

---

## 12. CHECKLIST DE INTEGRACIÓN

```
✓ Backend corriendo en :3000
  ├─ Verificar: curl http://localhost:3000
  └─ Resultado: {"mensaje": "..."}

✓ Frontend corriendo en :4200
  ├─ Verificar: http://localhost:4200
  └─ Resultado: Aplicación cargada

✓ MongoDB conectada
  ├─ Verificar: Logs en terminal
  └─ Resultado: "MongoDB conectado"

✓ CORS habilitado
  ├─ Verificar: POST desde Angular
  └─ Resultado: Sin errores CORS

✓ GastoService usa apiUrl correcto
  ├─ Verificar: this.apiUrl = 'http://localhost:3000/api'
  └─ Resultado: Requests van al backend

✓ Formulario envía datos
  ├─ Verificar: F12 → Network
  └─ Resultado: POST visible en Network

✓ Reporte carga datos
  ├─ Verificar: GET /api/facturas
  └─ Resultado: Tabla se llena

✓ Impuestos calculados
  ├─ Verificar: 12% en cada factura
  └─ Resultado: Matemática correcta

✓ Eliminar funciona
  ├─ Verificar: DELETE request
  └─ Resultado: Dato desaparece

✓ Persistencia de datos
  ├─ Verificar: MongoDB Atlas
  └─ Resultado: Datos en BD
```

---

**¡Todos los flujos documentados! 📊**
