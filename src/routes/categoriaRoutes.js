import { Router } from 'express';
import {
  obtenerCategorias,
  obtenerCategoriaPorId,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria
} from '../controllers/categoriaController.js';

const enrutador = Router();

// Definimos las rutas y las conectamos con las funciones del controlador
enrutador.get('/', obtenerCategorias);
enrutador.get('/:id', obtenerCategoriaPorId);
enrutador.post('/', crearCategoria);
enrutador.put('/:id', actualizarCategoria);
enrutador.delete('/:id', eliminarCategoria);

export default enrutador;
