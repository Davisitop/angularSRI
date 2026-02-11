# 🚀 GUÍA DESPLIEGUE AWS - PASO A PASO

## 📋 REQUISITOS PREVIOS

- [ ] Cuenta AWS (si no tienes, regístrate en https://aws.amazon.com)
- [ ] MongoDB Atlas cuenta configurada (ya tienes)
- [ ] Tu MONGODB_URI lista
- [ ] SSH client (PowerShell en Windows ya tiene)

---

## ✅ PASO 1: CREAR INSTANCIA EC2 (10 MIN)

### 1.1 Ir a AWS Console

1. Abre https://console.aws.amazon.com
2. Login a tu cuenta
3. En buscador, escribe "EC2"
4. Haz click en "EC2"

### 1.2 Crear instancia

1. Haz click en "Launch Instance"
2. Dale nombre: `calculadora-sri`

### 1.3 Seleccionar SO

```
Buscar: Ubuntu
Seleccionar: Ubuntu 22.04 LTS
Estado: Gratuito
```

### 1.4 Tipo de instancia

```
Instance type: t2.micro
Nota: ✓ Este es GRATUITO en free tier
```

### 1.5 Crear keypair

1. Haz click en "Create new key pair"
2. Nombre: `calculadora-sri`
3. Haz click en "Create key pair"
4. **Se descarga `calculadora-sri.pem`** ← Guarda este archivo

### 1.6 Configurar Security Group

Haz click en "Edit" en "Network settings":

```
✓ SSH (22)       → 0.0.0.0/0  (tu IP es mejor)
✓ HTTP (80)      → 0.0.0.0/0
✓ HTTPS (443)    → 0.0.0.0/0
✓ Custom (3000)  → 0.0.0.0/0  (para pruebas)
```

### 1.7 Lanzar

1. Haz click en "Launch Instance"
2. Espera 1-2 minutos
3. Verás: "Instance is now running"
4. **Copia la IP pública** (ejemplo: 54.123.45.67)

---

## ✅ PASO 2: CONECTAR POR SSH (5 MIN)

### 2.1 En PowerShell (como Administrador)

```powershell
# Coloca el archivo .pem en una carpeta fácil
$keyPath = "C:\Users\USER\Desktop\calculadora-sri.pem"
$ip = "tu-ip-publica"  # Reemplaza con tu IP

# Conectar por SSH
ssh -i $keyPath ubuntu@$ip
```

**Verás:**
```
Welcome to Ubuntu 22.04 LTS
$
```

---

## ✅ PASO 3: INSTALAR NODE.JS (5 MIN)

**En la terminal SSH:**

```bash
sudo apt update
sudo apt install nodejs npm -y
node --version      # Debe mostrar v18+
npm --version       # Debe mostrar 9+
```

---

## ✅ PASO 4: DESCARGAR TU CÓDIGO (5 MIN)

### Opción A: Desde GitHub (si tienes repositorio)

```bash
git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo/backend
```

### Opción B: Subir archivos via SCP (si no tienes Git)

**En PowerShell (tu PC, no SSH):**

```powershell
$keyPath = "C:\Users\USER\Desktop\calculadora-sri.pem"
$ip = "tu-ip-publica"

# Sube carpeta backend
scp -i $keyPath -r "C:\Users\USER\Desktop\Practica01\backend" ubuntu@$ip:/home/ubuntu/

# Conecta nuevamente
ssh -i $keyPath ubuntu@$ip

# En SSH, ve a la carpeta
cd backend
```

---

## ✅ PASO 5: CONFIGURAR .ENV (2 MIN)

**En la terminal SSH:**

```bash
nano .env
```

**Pega esto (cambia los valores):**

```env
MONGODB_URI=mongodb+srv://tu-usuario:tu-contraseña@cluster.mongodb.net/calculadora-sri
PORT=3000
NODE_ENV=production
CORS_ORIGIN=http://tu-ip-publica
```

**Para guardar:**
- Presiona: `Ctrl + O`
- Presiona: `Enter`
- Presiona: `Ctrl + X`

---

## ✅ PASO 6: INSTALAR DEPENDENCIAS (3 MIN)

**En SSH:**

```bash
npm install
```

Espera a que termine...

---

## ✅ PASO 7: PROBAR LOCALMENTE EN AWS (2 MIN)

**En SSH:**

```bash
npm start
```

**Debes ver:**
```
Servidor ejecutándose en puerto: 3000
MongoDB conectado exitosamente ✓
```

Presiona `Ctrl + C` para detener.

---

## ✅ PASO 8: INSTALAR PM2 (2 MIN)

PM2 gestiona el proceso y lo reinicia automáticamente.

**En SSH:**

```bash
sudo npm install -g pm2
```

---

## ✅ PASO 9: INICIAR CON PM2 (2 MIN)

**En SSH:**

```bash
pm2 start server.js --name "calculadora-sri"
pm2 save
sudo pm2 startup
```

**Verás:**
```
[PM2] Spawning daemon
[PM2] PM2 started
```

---

## ✅ PASO 10: VERIFICAR QUE ESTÁ CORRIENDO (1 MIN)

**En SSH:**

```bash
pm2 list
pm2 logs
```

---

## 🧪 PROBAR DESDE TU PC

Abre **PowerShell en tu PC (no en SSH)**:

```powershell
$ip = "tu-ip-publica"

# Test 1: Verificar servidor
curl http://$ip:3000

# Test 2: Crear factura
$body = @{
    ruc = "1234567890123"
    valor = 500
    gasto = "Vivienda"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://$ip:3000/api/facturas" `
    -Method Post `
    -Body $body `
    -ContentType "application/json" | ConvertTo-Json
```

**Debes ver:**
```json
{
  "success": true,
  "message": "Factura creada exitosamente",
  "data": {...}
}
```

---

## 🔗 CONECTAR FRONTEND A AWS

En tu PC, cambia la URL en `frontend/src/app/services/gasto.ts`:

**De:**
```typescript
private apiUrl = 'http://localhost:3000/api/facturas';
```

**A:**
```typescript
private apiUrl = 'http://tu-ip-publica:3000/api/facturas';
```

Luego ejecuta:
```bash
cd frontend
ng serve
```

Abre http://localhost:4200 y ¡prueba crear facturas!

---

## 📊 COMANDOS ÚTILES EN AWS

```bash
# Ver procesos
pm2 list

# Ver logs en tiempo real
pm2 logs

# Reiniciar servidor
pm2 restart calculadora-sri

# Detener servidor
pm2 stop calculadora-sri

# Eliminar proceso
pm2 delete calculadora-sri

# Ver uso CPU/memoria
pm2 monit
```

---

## 🌐 CONFIGURAR DOMINIO (OPCIONAL)

Si quieres un dominio personalizado:

1. Compra dominio (GoDaddy, Namecheap, etc)
2. En DNS settings, crea A record:
   - Nombre: @
   - Apunta a: IP pública de AWS
3. Espera 24-48 horas a que se propague
4. Accede a tu sitio por: http://tu-dominio.com

---

## 🔒 HTTPS CON CERTBOT (OPCIONAL)

Para tener HTTPS (recomendado):

```bash
# Instalar Certbot
sudo apt install certbot -y

# Crear certificado
sudo certbot certonly --standalone -d tu-dominio.com

# Configurar Nginx después
```

---

## 🚨 TROUBLESHOOTING

### Error: "Connection refused"

```bash
# Verifica que PM2 está corriendo
pm2 list

# Reinicia PM2
pm2 restart calculadora-sri

# Mira los logs
pm2 logs
```

### Error: "MongoDB connection failed"

```bash
# Verifica .env tiene MONGODB_URI correcta
cat .env

# En MongoDB Atlas:
# Network Access → Add IP
# Agrega: 0.0.0.0/0 (permite todas)
```

### Error: "Cannot POST /api/facturas"

```bash
# Verifica puerto en Security Group (3000 debe estar abierto)
# Reinicia servidor
pm2 restart calculadora-sri
```

---

## ✅ CHECKLIST FINAL

- [ ] Instancia EC2 creada
- [ ] SSH conecta correctamente
- [ ] Node.js instalado (v18+)
- [ ] Código descargado
- [ ] .env configurado
- [ ] npm install completó
- [ ] PM2 corriendo servidor
- [ ] Puedo hacer POST desde PC
- [ ] MongoDB Atlas permite conexión
- [ ] Frontend conectado a AWS API

---

## 🎉 ¡LISTO!

Cuando todo funcione, tendrás:
- ✅ Backend corriendo en AWS
- ✅ MongoDB conectado
- ✅ API respondiendo
- ✅ Frontend comunicando con API
- ✅ Datos guardándose en MongoDB

**¿Necesitas ayuda en algún paso?** Pregunta ahora 👇

---

## 📚 RECURSOS ÚTILES

- AWS Console: https://console.aws.amazon.com
- MongoDB Atlas: https://cloud.mongodb.com
- PM2 Docs: https://pm2.keymetrics.io/
- Tutoriales: https://docs.aws.amazon.com
