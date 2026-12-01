const express = require('express');
const router = express.Router();
const controller = require('../Controller/gastos.controller');
const control = require('../Controller/Categorias.controller');


router.get('/gastos', controller.obtenerGastos);//alimenta el boton select
router.get('/categorias', control.obtenerCategorias);//alimenta la seccion inferior de registros
router.post('/gastos', controller.agregarGasto);//crear un nuevo gasto
module.exports = router;