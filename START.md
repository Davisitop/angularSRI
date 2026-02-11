# 🚀 INICIAR LA APLICACIÓN COMPLETA

## 📋 Estructura del Proyecto

```
Practica01/
├── frontend/          ← Aplicación Angular
│   ├── src/
│   ├── package.json
│   └── angular.json
├── backend/           ← API Node.js/Express
│   ├── server.js
│   ├── package.json
│   └── .env
├── START.md           ← Este archivo
└── package.json       ← Raíz del proyecto
```

---

## ⚡ OPCIÓN 1: Inicio Rápido (Recomendado)

### Terminal 1 - Backend

```bash
cd backend
npm install
npm run dev
```

**Resultado esperado:**
```
Servidor ejecutándose en puerto: 3000
MongoDB conectado exitosamente ✓
```

### Terminal 2 - Frontend

```bash
cd frontend
npm install
ng serve
```

**Resultado esperado:**
```
✔ Compiled successfully.
Application bundle generated successfully
Local: http://localhost:4200/
```

### Acceder a la aplicación

Abrir navegador en: **http://localhost:4200**

---

## 🔧 OPCIÓN 2: Configuración de Bases de Datos

### Paso 1: Crear Cuenta en MongoDB Atlas

1. Ir a: https://www.mongodb.com/cloud/atlas
2. Crear cuenta gratuita
3. Crear un cluster gratuito
4. Generar credenciales de acceso

### Paso 2: Obtener Connection String

1. En MongoDB Atlas, ir a "Connect"
2. Seleccionar "Connect your application"
3. Copiar el connection string

Ejemplo:
```
mongodb+srv://usuario:contraseña@cluster.mongodb.net/calculadora-sri?retryWrites=true&w=majority
```

### Paso 3: Configurar Backend

Crear archivo `backend/.env`:

```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/calculadora-sri?retryWrites=true&w=majority
PORT=3000
NODE_ENV=development
CORS_ORIGIN=http://localhost:4200
```

**Reemplazar:**
- `usuario` → Tu usuario de MongoDB
- `contraseña` → Tu contraseña
- `cluster` → Tu nombre de cluster

### Paso 4: Verificar Conexión

```bash
cd backend
npm run dev
```

Debe mostrar:
```
MongoDB conectado exitosamente ✓
```

---

## 🧪 PRUEBAS MANUALES

### 1. Verificar que el backend responde

```bash
curl http://localhost:3000
```

Debe retornar:
```json
{
  "mensaje": "Bienvenido a la API del Calculadora SRI"
}
```

### 2. Crear una factura

```bash
curl -X POST http://localhost:3000/api/facturas \
  -H "Content-Type: application/json" \
  -d '{
    "ruc": "1234567890123",
    "valor": 100,
    "gasto": "Vivienda"
  }'
```

### 3. Obtener todas las facturas

```bash
curl http://localhost:3000/api/facturas
```

---

## 🌐 USO DE LA APLICACIÓN

### Navegación

1. **Inicio** - Landing page con información general
2. **Información** - Datos de los tipos de gastos deducibles
3. **Registro** - Formulario para agregar nuevas facturas
4. **Reporte** - Tabla con todas las facturas y totales

### Flujo Típico

```
1. Ir a "Información" → Ver categorías disponibles
2. Ir a "Registro" → Llenar formulario
   - RUC: 13 dígitos (ej: 1234567890123)
   - Valor: cantidad en USD (ej: 500)
   - Tipo: Vivienda, Salud o Educación
3. Presionar "Agregar Gasto" → Se guarda en base de datos
4. Ir a "Reporte" → Ver factura registrada
5. Ver el impuesto calculado automáticamente (12% del valor)
```

---

## 📦 INSTALACIÓN DESDE CERO

Si quieres instalar todo nuevamente:

### Backend

```bash
cd backend
rm -r node_modules package-lock.json
npm install
```

### Frontend

```bash
cd frontend
rm -r node_modules package-lock.json
npm install
```

---

## 🐛 TROUBLESHOOTING

### Error: "Cannot find module 'express'"

**Solución:**
```bash
cd backend
npm install
```

### Error: "ECONNREFUSED 127.0.0.1:3000"

**Solución:** El backend no está corriendo
```bash
cd backend
npm run dev
```

### Error: "CORS error" en navegador

**Solución:** Verificar que `CORS_ORIGIN` en `.env` sea correcto
```env
CORS_ORIGIN=http://localhost:4200
```

### Error: "MongooseError: Cannot connect to MongoDB"

**Solución:** 
1. Verificar MONGODB_URI en `.env`
2. Verificar credenciales de MongoDB Atlas
3. Agregar IP a whitelist en MongoDB Atlas

### Error: "Formulario no se envía"

**Solución:** Verificar en la consola del navegador (F12) si hay errores de red

---

## 📊 VERIFICAR QUE TODO FUNCIONA

Ejecutar estos comandos en una terminal:

```bash
# Backend
curl http://localhost:3000

# Frontend
curl http://localhost:4200
```

Si ambos retornan contenido HTML/JSON, todo está funcionando ✓

---

## 🚀 DESPLEGAR A AWS (Después de probar localmente)

1. Leer: `backend/AWS_DEPLOYMENT.md`
2. Crear instancia EC2
3. Configurar MongoDB Atlas
4. Desplegar código

---

## 📝 ARCHIVOS IMPORTANTES

| Archivo | Propósito |
|---------|-----------|
| `backend/.env` | Configuración (llenar con tu MongoDB URI) |
| `backend/server.js` | Punto de entrada del servidor |
| `backend/package.json` | Dependencias y scripts |
| `frontend/src/app/services/gasto.ts` | Servicio de conexión al API |
| `frontend/angular.json` | Configuración Angular |

---

## ✅ CHECKLIST FINAL

- [ ] MongoDB Atlas cuenta creada
- [ ] Backend instalado (`npm install`)
- [ ] Backend configurado (`.env` con MONGODB_URI)
- [ ] Backend corriendo (`npm run dev` en puerto 3000)
- [ ] Frontend instalado (`npm install`)
- [ ] Frontend corriendo (`ng serve` en puerto 4200)
- [ ] Navegador abierto en http://localhost:4200
- [ ] Puedo ver la aplicación
- [ ] Puedo crear facturas
- [ ] Las facturas se guardan en MongoDB
- [ ] El impuesto se calcula (12%)

---

## 🎯 Próximos Pasos

1. **Probar localmente** - Crear varias facturas
2. **Verificar datos** - Ver en MongoDB Atlas
3. **Leer documentación** - `backend/README.md`
4. **Desplegar** - `backend/AWS_DEPLOYMENT.md`

---

## 📞 SOPORTE

Si algo no funciona:

1. Revisar archivo de logs en terminal
2. Leer la sección de Troubleshooting arriba
3. Verificar que los puertos (3000, 4200) no estén en uso
4. Reiniciar los servidores

---

**¡Listo! La aplicación está lista para usar. 🎉**

Presionar cualquier botón de navegación para comenzar.
