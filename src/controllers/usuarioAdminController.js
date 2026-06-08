import UsuarioAdmin from '../models/UsuarioAdmin.js';

// Obtener todos los usuarios administradores (GET)
export const obtenerUsuariosAdmin = async (req, res) => {
  try {
    const usuarios = await UsuarioAdmin.findAll();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los usuarios administradores', error });
  }
};

// Obtener un usuario administrador por su ID (GET)
export const obtenerUsuarioAdminPorId = async (req, res) => {
  try {
    const usuario = await UsuarioAdmin.findByPk(req.params.id);
    if (usuario) {
      res.json(usuario);
    } else {
      res.status(404).json({ mensaje: 'Usuario administrador no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el usuario administrador', error });
  }
};

// Crear un nuevo usuario administrador (POST)
export const crearUsuarioAdmin = async (req, res) => {
  try {
    const nuevoUsuario = await UsuarioAdmin.create(req.body);
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el usuario administrador', error });
  }
};

// Actualizar un usuario administrador existente (PUT)
export const actualizarUsuarioAdmin = async (req, res) => {
  try {
    const usuario = await UsuarioAdmin.findByPk(req.params.id);
    if (usuario) {
      await usuario.update(req.body);
      res.json(usuario);
    } else {
      res.status(404).json({ mensaje: 'Usuario administrador no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el usuario administrador', error });
  }
};

// Eliminar un usuario administrador (DELETE)
export const eliminarUsuarioAdmin = async (req, res) => {
  try {
    const usuario = await UsuarioAdmin.findByPk(req.params.id);
    if (usuario) {
      await usuario.destroy();
      res.json({ mensaje: 'Usuario administrador eliminado correctamente' });
    } else {
      res.status(404).json({ mensaje: 'Usuario administrador no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el usuario administrador', error });
  }
};
