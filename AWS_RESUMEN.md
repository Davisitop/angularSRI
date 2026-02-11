# 🚀 DESPLIEGUE AWS - RESUMEN EJECUTIVO

## 📖 DOCUMENTOS CREADOS

He creado **3 guías completas** para tu despliegue en AWS:

### 1. **[AWS_DEPLOYMENT_SIMPLE.md](AWS_DEPLOYMENT_SIMPLE.md)** - GUÍA DETALLADA
La guía más completa con todo explicado:
- ✅ 10 pasos detallados
- ✅ Explicaciones en cada paso
- ✅ Comandos exactos a copiar
- ✅ Troubleshooting incluido

**Usa esta si es tu primera vez en AWS**

---

### 2. **[AWS_CHECKLIST.md](AWS_CHECKLIST.md)** - VERSIÓN RÁPIDA
Para cuando ya sabes AWS:
- ✅ Checklist de pasos
- ✅ Tabla resumen
- ✅ Comandos clave
- ✅ Tiempo estimado: 35 minutos

**Usa esta para referencia rápida**

---

### 3. **[test-aws.ps1](test-aws.ps1)** - SCRIPT AUTOMÁTICO
Verifica que todo funciona después de desplegar:
```powershell
./test-aws.ps1 -IP "tu-ip-publica"
```

Prueba: ✅ Conectividad, ✅ POST, ✅ GET, ✅ Filtrado

---

## ⚡ VERSIÓN SUPER RÁPIDA (para impacientes)

### Paso 1: Crear EC2
```
AWS Console → EC2 → Launch Instance
- Nombre: calculadora-sri
- SO: Ubuntu 22.04 LTS (free)
- Tipo: t2.micro (free)
- Key pair: Descargar calculadora-sri.pem
- Security Group: Abrir 22, 80, 443, 3000
- Launch
```
**Copia IP pública cuando diga "Running"**

---

### Paso 2: Conectar SSH
```powershell
$keyPath = "C:\Users\USER\Desktop\calculadora-sri.pem"
$ip = "tu-ip-publica"
ssh -i $keyPath ubuntu@$ip
```

---

### Paso 3: En la terminal SSH
```bash
# Instalar
sudo apt update && sudo apt install nodejs npm -y

# Descargar código (opción GitHub)
git clone tu-repo-url
cd backend

# O (opción SCP desde tu PC en PowerShell - ANTES de SSH)
# scp -i keyPath -r "C:\...\backend" ubuntu@$ip:/home/ubuntu/

# Configurar
nano .env
# MONGODB_URI=...

# Instalar deps
npm install

# Probar
npm start
# Ctrl+C

# Instalar PM2
sudo npm install -g pm2

# Ejecutar
pm2 start server.js --name "calculadora-sri"
pm2 save
sudo pm2 startup
```

---

### Paso 4: Probar desde tu PC
```powershell
# En PowerShell tu PC (NO en SSH)
$ip = "tu-ip-publica"

# Test
curl http://$ip:3000

# Crear factura
$body = @{ruc="1234567890123";valor=500;gasto="Vivienda"} | ConvertTo-Json
Invoke-RestMethod -Uri "http://$ip:3000/api/facturas" -Method Post -Body $body -ContentType "application/json"
```

---

### Paso 5: Conectar frontend
```powershell
# En tu PC
# Edita: frontend\src\app\services\gasto.ts
# Cambia: private apiUrl = 'http://tu-ip:3000/api/facturas';

cd frontend
ng serve
# Abre http://localhost:4200
```

---

## 🎯 ELIJE TU CAMINO

### 🟢 Si es tu PRIMERA VEZ en AWS:
→ Lee **[AWS_DEPLOYMENT_SIMPLE.md](AWS_DEPLOYMENT_SIMPLE.md)**

Toma 35 minutos pero muy fácil de seguir

---

### 🟠 Si YA CONOCES AWS:
→ Usa **[AWS_CHECKLIST.md](AWS_CHECKLIST.md)**

Referencia rápida, todos los pasos

---

### 🟡 Si SOLO NECESITAS VERIFICAR:
→ Ejecuta **[test-aws.ps1](test-aws.ps1)**

```powershell
./test-aws.ps1 -IP "tu-ip"
```

---

## 🔑 REQUISITOS ANTES DE EMPEZAR

- ✅ Cuenta AWS (gratuita)
- ✅ MongoDB Atlas configurado
- ✅ MONGODB_URI lista
- ✅ PowerShell en Windows
- ✅ Tu código en local (ya tienes)

---

## 💰 COSTO

```
EC2 t2.micro:        $0  (free tier)
MongoDB Atlas free:  $0  (free tier)
Dominio (opcional):  $12/año
Bandwidth (gratis):  $0 en AWS
────────────────────────
TOTAL PRIMER AÑO:   ~$0-$1
```

---

## ⏱️ TIEMPO TOTAL

| Parte | Tiempo |
|------|--------|
| Crear EC2 | 5 min |
| SSH + Node | 10 min |
| Código + config | 10 min |
| PM2 + test | 10 min |
| **TOTAL** | **35 min** |

---

## ✅ AL FINAL TENDRÁS

✅ Backend corriendo 24/7 en AWS
✅ MongoDB guardando datos
✅ API respondiendo públicamente
✅ Frontend conectado a AWS
✅ Facturas creándose desde web
✅ Dominio listo (opcional)
✅ HTTPS listo (opcional)

---

## 🆘 SOPORTE

Si algo no funciona:

1. **Revisa Troubleshooting en [AWS_DEPLOYMENT_SIMPLE.md](AWS_DEPLOYMENT_SIMPLE.md)**
2. **Corre [test-aws.ps1](test-aws.ps1)** para ver dónde falla
3. **Verifica Security Group** tenga puertos abiertos
4. **Verifica MongoDB Atlas** permite IP de AWS

---

## 🎉 ¡LISTO!

Elige una guía arriba y empieza. ¿Necesitas algo específico?

**Si es tu primera vez → Usa [AWS_DEPLOYMENT_SIMPLE.md](AWS_DEPLOYMENT_SIMPLE.md)** 👈
