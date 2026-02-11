const express = require('express');
const {
  crearFactura,
  obtenerFacturas,
  obtenerFacturaPorId,
  actualizarFactura,
  eliminarFactura,
  obtenerFacturasPorGasto,
} = require('../controllers/facturasController');

const router = express.Router();

// Rutas principales
router.post('/', crearFactura);
router.get('/', obtenerFacturas);
router.get('/gasto/:tipo', obtenerFacturasPorGasto);
router.get('/:id', obtenerFacturaPorId);
router.put('/:id', actualizarFactura);
router.delete('/:id', eliminarFactura);

module.exports = router;
