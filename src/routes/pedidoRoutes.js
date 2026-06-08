import { Router } from 'express';
import {
  obtenerPedidos,
  obtenerPedidoPorId,
  crearPedido,
  actualizarPedido,
  eliminarPedido
} from '../controllers/pedidoController.js';

const enrutador = Router();

// Definimos las rutas y las conectamos con las funciones del controlador
enrutador.get('/', obtenerPedidos);
enrutador.get('/:id', obtenerPedidoPorId);
enrutador.post('/', crearPedido);
enrutador.put('/:id', actualizarPedido);
enrutador.delete('/:id', eliminarPedido);

export default enrutador;
