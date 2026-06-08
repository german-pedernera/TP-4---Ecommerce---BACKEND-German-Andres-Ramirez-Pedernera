import { DataTypes } from 'sequelize';
import database from '../config/database.js';

// Definimos el modelo Categoria (Tabla 'categorias' en la base de datos)
const Categoria = database.define('Categoria', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre: {
    type: DataTypes.STRING,
    allowNull: false
  },
  descripcion: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: 'categorias',
  timestamps: false
});

export default Categoria;
