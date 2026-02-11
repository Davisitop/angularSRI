# 🚀 PRUEBAS MONGODB Y AWS - INSTRUCCIONES PASO A PASO

## ⚡ OPCIÓN 1: PRUEBA RÁPIDA (5 MINUTOS)

### Paso 1: Inicia el backend

```bash
cd backend
npm run dev
```

**Debes ver:**
```
Servidor ejecutándose en puerto: 3000
MongoDB conectado exitosamente ✓
```

Si ves error de MongoDB, ve a [Troubleshooting](#troubleshooting).

### Paso 2: Ejecuta el script de prueba (Nueva terminal PowerShell)

```bash
cd backend
.\test-api.ps1
```

**Verás:**
- ✓ TEST 1: Servidor corriendo
- ✓ TEST 2: Health check
- ✓ TEST 3: Crear factura
- ✓ TEST 4: Obtener todas
- ✓ TEST 5: Obtener por ID
- ✓ TEST 6: Filtrar por tipo
- ✓ TEST 7: Actualizar
- ✓ TEST 8: Eliminar

### Paso 3: Verifica en MongoDB Atlas

1. Ve a: https://cloud.mongodb.com
2. Login a tu cuenta
3. Haz click en "Databases"
4. Selecciona tu cluster
5. Haz click en "Collections"
6. Abre `calculadora-sri` → `facturas`
7. **Verás el documento creado** ✓

---

## 🌐 OPCIÓN 2: PRUEBA MANUAL CON cURL

### Crear factura

```bash
curl -X POST http://localhost:3000/api/facturas `
  -H "Content-Type: application/json" `
  -d '{
    "ruc": "1234567890123",
    "valor": 500,
    "gasto": "Vivienda"
  }'
```

### Obtener todas

```bash
curl http://localhost:3000/api/facturas
```

### Obtener por tipo

```bash
curl http://localhost:3000/api/facturas/gasto/Vivienda
```

---

## 🏗️ OPCIÓN 3: DESPLEGAR A AWS (30 MINUTOS)

### Requisito previo: Tienes MongoDB Atlas configurado

Si aún no tienes:
1. Ve a https://www.mongodb.com/cloud/atlas
2. Crea cuenta (gratuita)
3. Crea cluster (gratuito)
4. Obtén MONGODB_URI
5. Actualiza `backend/.env`

### Paso 1: Crear Instancia EC2

```
AWS Console → EC2 Dashboard → Launch Instance

Opciones:
- AMI: Ubuntu 22.04 LTS (gratuito)
- Instance type: t2.micro (gratuito)
- Security Group:
  * SSH (22) - desde tu IP
  * HTTP (80) - 0.0.0.0/0
  * HTTPS (443) - 0.0.0.0/0
  * Custom (3000) - 0.0.0.0/0 (para pruebas)

Descarga: tu-keypair.pem
```

### Paso 2: Conectar por SSH

```bash
# En PowerShell (como Administrador):
$keyPath = "C:\ruta\a\tu\keypair.pem"
$ip = "tu-instancia-ip"
ssh -i $keyPath ubuntu@$ip
```

### Paso 3: Instalar Node.js

```bash
sudo apt update
sudo apt install nodejs npm -y
node --version  # Debe mostrar v18+
```

### Paso 4: Descargar código

```bash
# Si está en GitHub:
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo/backend

# Si no tienes Git, sube archivos via SCP:
scp -i keypair.pem -r backend ubuntu@ip:/home/ubuntu/
ssh -i keypair.pem ubuntu@ip
cd backend
```

### Paso 5: Configurar .env

```bash
nano .env
```

Pega:
```env
MONGODB_URI=mongodb+srv://usuario:contraseña@cluster.mongodb.net/calculadora-sri
PORT=3000
NODE_ENV=production
CORS_ORIGIN=http://tu-ip-publica
```

Presiona: `Ctrl+O` → Enter → `Ctrl+X`

### Paso 6: Instalar dependencias

```bash
npm install
```

### Paso 7: Probar localmente en AWS

```bash
npm start
```

Debe mostrar:
```
Servidor ejecutándose en puerto: 3000
MongoDB conectado exitosamente ✓
```

Presiona: `Ctrl+C` para detener

### Paso 8: Instalar PM2 (gestor de procesos)

```bash
sudo npm install -g pm2
pm2 start server.js --name "calculadora-sri"
pm2 save
sudo pm2 startup
```

---

## ✅ VERIFICAR DESPLIEGUE

### Test 1: Desde tu PC a AWS

```bash
# Reemplaza IP con tu IP de AWS
curl http://tu-ip-aws:3000
```

**Respuesta esperada:**
```json
{"mensaje": "Bienvenido a la API del Calculadora SRI"}
```

### Test 2: Crear factura en AWS

```bash
curl -X POST http://tu-ip-aws:3000/api/facturas `
  -H "Content-Type: application/json" `
  -d '{
    "ruc": "9999999999999",
    "valor": 1000,
    "gasto": "Educación"
  }'
```

### Test 3: Verificar en MongoDB Atlas

1. Ve a https://cloud.mongodb.com
2. Haz click en tu cluster
3. Collections → facturas
4. **Debes ver la factura creada desde AWS** ✓

---

## 🎯 ESTADO VERIFICADO

Cuando todo funcione, deberías poder:

✅ Crear factura desde local → aparece en MongoDB
✅ Ver datos en MongoDB Atlas dashboard
✅ Crear factura desde AWS → aparece en MongoDB
✅ Conectar frontend a AWS y crear facturas
✅ Todos los CRUD funcionando (Create, Read, Update, Delete)

---

## 🔍 TROUBLESHOOTING

### Error 1: "MongoDB conectado exitosamente" NO aparece

**Problema:** MongoDB no conecta

**Soluciones:**
1. Verifica MONGODB_URI en `.env`
2. En MongoDB Atlas → Network Access → Add IP
   - Agrega tu IP (AWS: usa 0.0.0.0/0 para permitir todas)
3. Verifica contraseña (sin caracteres especiales o escapados)

**Comando para verificar:**
```bash
npm start
# Busca "MongoDB conectado" en los logs
```

### Error 2: "Cannot POST /api/facturas"

**Problema:** API no responde

**Soluciones:**
1. Verifica puerto 3000 en Security Group (debe estar abierto)
2. Verifica que backend está corriendo: `pm2 list`
3. Reinicia: `pm2 restart calculadora-sri`

### Error 3: "Connection refused"

**Problema:** No puede conectar a AWS

**Soluciones:**
1. Verifica IP pública de la instancia
2. Verifica Security Group abre puerto 3000
3. Verifica instancia está "Running"

### Error 4: "CORS error" en frontend

**Problema:** Frontend no puede comunicar con API

**Soluciones:**
1. Verifica CORS_ORIGIN en `.env` del backend
   ```env
   CORS_ORIGIN=http://tu-ip-aws:4200
   ```
2. Reinicia backend: `pm2 restart calculadora-sri`
3. En frontend, cambia apiUrl en `gasto.ts`:
   ```typescript
   private apiUrl = 'http://tu-ip-aws:3000/api/facturas';
   ```

---

## 📊 COMANDOS ÚTILES EN AWS

```bash
# Ver procesos corriendo
pm2 list

# Ver logs en tiempo real
pm2 logs

# Reiniciar servidor
pm2 restart calculadora-sri

# Detener servidor
pm2 stop calculadora-sri

# Ver uso CPU/memoria
pm2 monit
```

---

## 🎨 CONECTAR FRONTEND A AWS

Una vez que el backend esté corriendo en AWS:

### 1. Cambia la URL en frontend

En `frontend/src/app/services/gasto.ts`:

```typescript
// Cambiar de:
private apiUrl = 'http://localhost:3000/api/facturas';

// A:
private apiUrl = 'http://tu-ip-aws:3000/api/facturas';
```

### 2. Reinicia frontend

```bash
cd frontend
ng serve
```

### 3. Abre en navegador

http://localhost:4200

### 4. Prueba crear factura

- Ve a "Registro"
- Completa formulario
- Presiona "Agregar Gasto"
- ¡Debe guardarse en MongoDB via AWS!

---

## 📝 CHECKLIST FINAL

### MongoDB Local
- [ ] Backend inicia sin errores
- [ ] "MongoDB conectado exitosamente" visible
- [ ] `./test-api.ps1` ejecuta todos los tests exitosamente
- [ ] Datos aparecen en MongoDB Atlas

### AWS Deployment
- [ ] EC2 instance creada y "Running"
- [ ] SSH conecta correctamente
- [ ] Node.js instalado (v18+)
- [ ] Código descargado
- [ ] .env configurado con MONGODB_URI
- [ ] `npm install` completó sin errores
- [ ] PM2 corriendo servidor
- [ ] Puedo hacer POST desde mi PC a AWS
- [ ] MongoDB Atlas permite conexión desde AWS
- [ ] Datos creados en AWS aparecen en MongoDB

### Integración
- [ ] Frontend tiene URL correcta (AWS IP)
- [ ] Frontend crea facturas
- [ ] Facturas se guardan en MongoDB via AWS
- [ ] CORS configurado (sin errores en consola)

---

## 🎉 ¡LISTO!

Cuando todo funcione, tendrás:
- ✅ Backend corriendo localmente
- ✅ Backend corriendo en AWS
- ✅ MongoDB conectado (local y AWS)
- ✅ Frontend comunicando con API AWS

**Próximo paso: Activar HTTPS y dominio personalizado**

Ver: `backend/AWS_DEPLOYMENT.md`

---

**¿Preguntas?** Revisa la sección Troubleshooting arriba 👆
