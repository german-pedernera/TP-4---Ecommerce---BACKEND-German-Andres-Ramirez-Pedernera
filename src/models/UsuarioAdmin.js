import { DataTypes } from 'sequelize';
import database from '../config/database.js';

// Definimos el modelo UsuarioAdmin (Tabla 'usuarios_admin' en la base de datos)
const UsuarioAdmin = database.define('UsuarioAdmin', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nombre_usuario: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  correo_electronico: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true
  },
  contrasena: {
    type: DataTypes.STRING,
    allowNull: false // En un proyecto real, esto debe estar encriptado (ej. con bcrypt)
  }
}, {
  tableName: 'usuarios_admin',
  timestamps: false
});

export default UsuarioAdmin;
