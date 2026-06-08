import { Sequelize } from 'sequelize';
import 'dotenv/config';

// Creamos la conexión a la base de datos usando las variables de entorno
const database = new Sequelize(
  process.env.DB_NAME, 
  process.env.DB_USER, 
  process.env.DB_PASS, 
  {
    host: process.env.DB_HOST,
    dialect: 'mysql', // Le decimos a Sequelize que usaremos MySQL
    port: 3306 // Puerto por defecto de MySQL
  }
);

export default database;
