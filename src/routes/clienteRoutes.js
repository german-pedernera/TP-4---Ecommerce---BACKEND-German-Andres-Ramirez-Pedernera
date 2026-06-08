import { Router } from 'express';
import {
  obtenerClientes,
  obtenerClientePorId,
  crearCliente,
  actualizarCliente,
  eliminarCliente
} from '../controllers/clienteController.js';

const enrutador = Router();

// Definimos las rutas y las conectamos con las funciones del controlador
enrutador.get('/', obtenerClientes);
enrutador.get('/:id', obtenerClientePorId);
enrutador.post('/', crearCliente);
enrutador.put('/:id', actualizarCliente);
enrutador.delete('/:id', eliminarCliente);

export default enrutador;
