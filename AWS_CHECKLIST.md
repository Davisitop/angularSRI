# ⚡ AWS DESPLIEGUE - CHECKLIST RÁPIDO

## 📋 ANTES DE EMPEZAR

```
[ ] Tengo cuenta AWS
[ ] Tengo MongoDB Atlas configurado
[ ] Tengo mi MONGODB_URI
[ ] PowerShell abierto como Administrador
```

---

## 🎯 10 PASOS

### 1️⃣ CREAR INSTANCIA EC2 (En AWS Console)

```
[ ] EC2 → Launch Instance
[ ] Nombre: calculadora-sri
[ ] SO: Ubuntu 22.04 LTS
[ ] Tipo: t2.micro
[ ] Key pair: Descargada como calculadora-sri.pem
[ ] Security: SSH(22), HTTP(80), HTTPS(443), 3000
[ ] Launch Instance
```

**Copia IP pública cuando esté "Running"**

---

### 2️⃣ CONECTAR SSH

```powershell
$keyPath = "C:\Users\USER\Desktop\calculadora-sri.pem"
$ip = "tu-ip-publica"
ssh -i $keyPath ubuntu@$ip
```

---

### 3️⃣ INSTALAR NODE.JS

```bash
sudo apt update
sudo apt install nodejs npm -y
node --version
```

---

### 4️⃣ DESCARGAR CÓDIGO

**Opción A (GitHub):**
```bash
git clone tu-repo-url
cd tu-repo/backend
```

**Opción B (SCP - en PowerShell tu PC):**
```powershell
scp -i $keyPath -r "C:\Users\USER\Desktop\Practica01\backend" ubuntu@$ip:/home/ubuntu/
```

---

### 5️⃣ CREAR .env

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

Guarda: `Ctrl+O` → `Enter` → `Ctrl+X`

---

### 6️⃣ INSTALAR DEPENDENCIAS

```bash
npm install
```

---

### 7️⃣ PROBAR LOCALMENTE

```bash
npm start
# Debe mostrar: "MongoDB conectado exitosamente ✓"
# Presiona Ctrl+C para salir
```

---

### 8️⃣ INSTALAR PM2

```bash
sudo npm install -g pm2
```

---

### 9️⃣ INICIAR CON PM2

```bash
pm2 start server.js --name "calculadora-sri"
pm2 save
sudo pm2 startup
```

---

### 🔟 VERIFICAR

```bash
pm2 list
pm2 logs
```

---

## 🧪 PROBAR DESDE TU PC

```powershell
# En PowerShell en tu PC (NO en SSH)
$ip = "tu-ip-publica"

# Test: Crear factura
$body = @{
    ruc = "1234567890123"
    valor = 500
    gasto = "Vivienda"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://$ip:3000/api/facturas" `
    -Method Post `
    -Body $body `
    -ContentType "application/json"
```

**Debes ver:** `"success": true` ✓

---

## 🎨 CONECTAR FRONTEND

En `frontend/src/app/services/gasto.ts`, cambia:

```typescript
// De:
private apiUrl = 'http://localhost:3000/api/facturas';

// A:
private apiUrl = 'http://tu-ip:3000/api/facturas';
```

Luego:
```bash
cd frontend
ng serve
```

Abre: http://localhost:4200

---

## ✅ CHECKLIST FINAL

```
[ ] EC2 creada y "Running"
[ ] SSH conecta correctamente
[ ] Node.js v18+ instalado
[ ] Código descargado
[ ] .env configurado con MONGODB_URI
[ ] npm install completó sin errores
[ ] npm start funcionó (MongoDB conectado)
[ ] PM2 corriendo servidor
[ ] pm2 list muestra proceso activo
[ ] POST desde PC a AWS funciona
[ ] Datos en MongoDB Atlas
[ ] Frontend conectado a AWS URL
[ ] Facturas se crean desde frontend
```

---

## 🆘 SI ALGO FALLA

| Problema | Solución |
|----------|----------|
| No conecta SSH | Verifica IP pública, keypair, Security Group SSH abierto |
| MongoDB no conecta | Agrega IP a MongoDB Atlas "Network Access" |
| POST falla | Abre puerto 3000 en Security Group |
| PM2 no arranca | Verifica `npm start` funciona antes |
| CORS error | Verifica CORS_ORIGIN en .env |

---

## 📊 TIEMPO ESTIMADO

| Paso | Tiempo |
|------|--------|
| 1-2: EC2 + SSH | 10 min |
| 3-4: Node + Código | 10 min |
| 5-6: .env + npm install | 5 min |
| 7-9: Test + PM2 | 5 min |
| 10: Verificación | 5 min |
| **TOTAL** | **~35 min** |

---

## 🎉 ¡LISTO!

Cuando todo esté verde, tu aplicación está **DEPLOYADA EN AWS**! 🚀

Puedes:
✅ Acceder via navegador (http://tu-ip:3000)
✅ Crear facturas desde frontend
✅ Ver datos en MongoDB Atlas
✅ Compartir URL pública

---

**¿En qué paso necesitas ayuda?** 👇
