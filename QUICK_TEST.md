# ⚡ PRUEBA RÁPIDA - 3 OPCIONES

## 🔵 OPCIÓN 1: VERIFICAR MONGODB LOCAL (5 MIN)

```powershell
# Terminal 1
cd backend
npm run dev

# Debes ver:
# ✓ Servidor ejecutándose en puerto: 3000
# ✓ MongoDB conectado exitosamente
```

```powershell
# Terminal 2
cd backend
.\test-api.ps1

# Verás todos los tests pasando ✓
```

**Luego verifica en MongoDB Atlas:**
- https://cloud.mongodb.com
- Collections → calculadora-sri → facturas
- ¡Ves los documentos creados! ✓

---

## 🌐 OPCIÓN 2: DESPLEGAR EN AWS (30 MIN)

### Pre-requisito
Tu `.env` debe tener `MONGODB_URI` válido

### Pasos

```bash
# 1. En tu PC - obtén tu IP pública
# Ve a: https://whatsmyipaddress.com

# 2. En AWS Console
# EC2 → Launch Instance
# - Ubuntu 22.04 LTS (t2.micro)
# - Security Group: SSH(22), HTTP(80), HTTPS(443), 3000

# 3. Descarga keypair.pem y conecta
ssh -i keypair.pem ubuntu@tu-ip-aws

# 4. En la instancia AWS
sudo apt update && sudo apt install nodejs npm -y

git clone https://github.com/tu-usuario/tu-repo.git
cd tu-repo/backend

nano .env
# Pega tu MONGODB_URI

npm install
npm start

# En otra terminal de AWS
sudo npm install -g pm2
pm2 start server.js --name "calculadora-sri"
pm2 save
sudo pm2 startup
```

---

## ✅ VERIFICAR QUE FUNCIONA

### Test 1: Desde tu PC a AWS
```bash
curl http://tu-ip-aws:3000
# Respuesta: {"mensaje": "Bienvenido..."}
```

### Test 2: Crear factura en AWS
```bash
curl -X POST http://tu-ip-aws:3000/api/facturas \
  -H "Content-Type: application/json" \
  -d '{"ruc":"1234567890123","valor":500,"gasto":"Vivienda"}'
```

### Test 3: En MongoDB Atlas
- Collections → Verás la factura creada desde AWS ✓

---

## 🎯 COMANDOS CLAVE

**Backend local:**
```bash
npm run dev          # Inicia servidor
.\test-api.ps1       # Ejecuta pruebas
```

**En AWS:**
```bash
pm2 list             # Ver procesos
pm2 logs             # Ver logs
pm2 restart calculadora-sri
pm2 stop calculadora-sri
```

---

## 🔴 SI ALGO FALLA

| Error | Solución |
|-------|----------|
| MongoDB no conecta | Verifica MONGODB_URI en .env |
| No ve datos en Atlas | Network Access → Add IP en MongoDB |
| API no responde en AWS | Verifica port 3000 en Security Group |
| CORS error frontend | Verifica CORS_ORIGIN en .env |

---

**¿Cuál necesitas probar primero?** 1️⃣, 2️⃣ o ambas?
