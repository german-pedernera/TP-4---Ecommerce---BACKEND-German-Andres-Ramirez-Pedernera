import { DataTypes } from 'sequelize';
import database from '../config/database.js';

// Definimos el modelo Pedido (Tabla 'pedidos' en la base de datos)
const Pedido = database.define('Pedido', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  fecha_pedido: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW // Por defecto toma la fecha y hora actual
  },
  estado_pedido: {
    type: DataTypes.STRING,
    defaultValue: 'Pendiente' // Ejemplos: Pendiente, Pagado, Enviado, Entregado
  },
  total: {
    type: DataTypes.FLOAT,
    allowNull: false
  }
}, {
  tableName: 'pedidos',
  timestamps: false
});

export default Pedido;
