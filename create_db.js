import mysql from 'mysql2/promise';
import 'dotenv/config';

async function crearBaseDeDatos() {
  try {
    // Nos conectamos a MySQL (sin especificar una base de datos todavía)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS
    });
    
    // Creamos la base de datos si no existe
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);
    console.log(`Base de datos '${process.env.DB_NAME}' verificada/creada exitosamente.`);
    
    // Cerramos la conexión
    await connection.end();
  } catch (error) {
    console.error("Error al crear la base de datos:", error);
  }
}

crearBaseDeDatos();
