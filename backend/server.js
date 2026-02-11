const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const cors = require('cors');
const bodyParser = require('body-parser');
const connectDB = require('./config/database');
const errorHandler = require('./middleware/errorHandler');
const facturasRoutes = require('./routes/facturas');

// Conectar a la base de datos
connectDB();

const app = express();

// ========================================
// MIDDLEWARE
// ========================================

// CORS Configuration
const corsOptions = {
  origin: '*', // Permitir todos los orígenes para pruebas y despliegue AWS
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200
};

app.use(cors(corsOptions));

app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========================================
// LOGGING
// ========================================

app.use((req, res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ========================================
// RUTAS
// ========================================

// Ruta de bienvenida
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'API Calculadora SRI - Servidor funcionando correctamente',
    version: '1.0.0',
    endpoints: {
      facturas: '/api/facturas',
      documentacion: '/api/docs',
    },
  });
});

// Ruta de salud
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Servidor en línea',
    timestamp: new Date().toISOString(),
  });
});

// Rutas de API
app.use('/api/facturas', facturasRoutes);

// ========================================
// MANEJO DE ERRORES
// ========================================

// Ruta 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Endpoint no encontrado',
    path: req.path,
  });
});

// Middleware de manejo de errores global
app.use(errorHandler);

// ========================================
// SERVIDOR
// ========================================

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   API Calculadora SRI - Node.js        ║
║   Servidor ejecutándose en puerto: ${PORT}   
║   Ambiente: ${process.env.NODE_ENV || 'development'}          
║   MongoDB: ${process.env.MONGODB_URI ? '✓ Conectado' : '✗ No conectado'}
╚════════════════════════════════════════╝
  `);
});

// Manejo de señales de parada
process.on('SIGTERM', () => {
  console.log('SIGTERM recibido. Cerrando servidor...');
  server.close(() => {
    console.log('Servidor cerrado');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT recibido. Cerrando servidor...');
  server.close(() => {
    console.log('Servidor cerrado');
    process.exit(0);
  });
});

module.exports = app;
