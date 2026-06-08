import Pedido from '../models/Pedido.js';

// Obtener todos los pedidos (GET)
export const obtenerPedidos = async (req, res) => {
  try {
    const pedidos = await Pedido.findAll();
    res.json(pedidos);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener los pedidos', error });
  }
};

// Obtener un pedido por su ID (GET)
export const obtenerPedidoPorId = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (pedido) {
      res.json(pedido);
    } else {
      res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener el pedido', error });
  }
};

// Crear un nuevo pedido (POST)
export const crearPedido = async (req, res) => {
  try {
    const nuevoPedido = await Pedido.create(req.body);
    res.status(201).json(nuevoPedido);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al crear el pedido', error });
  }
};

// Actualizar un pedido existente (PUT)
export const actualizarPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (pedido) {
      await pedido.update(req.body);
      res.json(pedido);
    } else {
      res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al actualizar el pedido', error });
  }
};

// Eliminar un pedido (DELETE)
export const eliminarPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    if (pedido) {
      await pedido.destroy();
      res.json({ mensaje: 'Pedido eliminado correctamente' });
    } else {
      res.status(404).json({ mensaje: 'Pedido no encontrado' });
    }
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al eliminar el pedido', error });
  }
};
