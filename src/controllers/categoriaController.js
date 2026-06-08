import Categoria from '../models/Categoria.js';

// Obtener todas las categorias (GET)
export const obtenerCategorias = async (req, res) => {
  try {
    const categorias = await Categoria.findAll();
    res.json(categorias);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener las categorias', error });
  }
};

// Obtener una categoria por su ID (GET)
export const obtenerCategoriaPorId = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (categoria) {
      res.json(categoria);
    } else {
      res.status(404).json({ mensaje: 'Categoria no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener la categoria', error });
  }
};

// Crear una nueva categoria (POST)
export const crearCategoria = async (req, res) => {
  try {
    const nuevaCategoria = await Categoria.create(req.body);
    res.status(201).json(nuevaCategoria);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear la categoria', error });
  }
};

// Actualizar una categoria existente (PUT)
export const actualizarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (categoria) {
      await categoria.update(req.body);
      res.json(categoria);
    } else {
      res.status(404).json({ mensaje: 'Categoria no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar la categoria', error });
  }
};

// Eliminar una categoria (DELETE)
export const eliminarCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    if (categoria) {
      await categoria.destroy();
      res.json({ mensaje: 'Categoria eliminada correctamente' });
    } else {
      res.status(404).json({ mensaje: 'Categoria no encontrada' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar la categoria', error });
  }
};
