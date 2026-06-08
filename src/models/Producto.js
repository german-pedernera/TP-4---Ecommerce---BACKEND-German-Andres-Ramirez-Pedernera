import { DataTypes } from 'sequelize';
import database from '../config/database.js';

// Definimos el modelo Producto (Tabla 'productos' en la base de datos)
const Producto = database.define('Producto', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false // No puede estar vacío
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true // Puede estar vacío
  },
  precio: {
    type: DataTypes.FLOAT,
    allowNull: false
  },
  stock: {
    type: DataTypes.INTEGER,
    defaultValue: 0 // Si no se especifica, el stock es 0
  }
}, {
  tableName: 'productos', // Nombre de la tabla en MySQL
  timestamps: false // No agregamos columnas createdAt y updatedAt por ahora para mantenerlo simple
});

export default Producto;
