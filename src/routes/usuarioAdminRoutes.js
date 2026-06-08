import { Router } from 'express';
import {
  obtenerUsuariosAdmin,
  obtenerUsuarioAdminPorId,
  crearUsuarioAdmin,
  actualizarUsuarioAdmin,
  eliminarUsuarioAdmin
} from '../controllers/usuarioAdminController.js';

const enrutador = Router();

// Definimos las rutas y las conectamos con las funciones del controlador
enrutador.get('/', obtenerUsuariosAdmin);
enrutador.get('/:id', obtenerUsuarioAdminPorId);
enrutador.post('/', crearUsuarioAdmin);
enrutador.put('/:id', actualizarUsuarioAdmin);
enrutador.delete('/:id', eliminarUsuarioAdmin);

export default enrutador;
