import { Router } from 'express';
import {
  obtenerProductos,
  obtenerProductoPorId,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from '../controllers/productoController.js';

const enrutador = Router();

// Definimos las rutas y las conectamos con las funciones del controlador
enrutador.get('/', obtenerProductos);
enrutador.get('/:id', obtenerProductoPorId);
enrutador.post('/', crearProducto);
enrutador.put('/:id', actualizarProducto);
enrutador.delete('/:id', eliminarProducto);

export default enrutador;
