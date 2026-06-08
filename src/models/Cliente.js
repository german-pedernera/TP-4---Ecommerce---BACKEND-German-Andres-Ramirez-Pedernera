import { DataTypes } from 'sequelize';
import database from '../config/database.js';

// Definimos el modelo Cliente (Tabla 'clientes' en la base de datos)
const Cliente = database.define('Cliente', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_completo: {
    type: DataTypes.STRING,
    allowNull: false
  },
  correo_electronico: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true // No se pueden repetir los correos
  },
  telefono: {
    type: DataTypes.STRING,
    allowNull: true
  },
  direccion: {
    type: DataTypes.STRING,
    allowNull: true
  }
}, {
  tableName: 'clientes',
  timestamps: false
});

export default Cliente;
