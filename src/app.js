import express from "express";
import database from "./config/database.js";

// Importamos todas nuestras rutas
import productoRoutes from './routes/productoRoutes.js';
import categoriaRoutes from './routes/categoriaRoutes.js';
import clienteRoutes from './routes/clienteRoutes.js';
import pedidoRoutes from './routes/pedidoRoutes.js';
import usuarioAdminRoutes from './routes/usuarioAdminRoutes.js';

const app = express();

// Permite a Express entender el formato JSON que enviamos en el "body" de las peticiones
app.use(express.json());

// Configuramos las rutas principales para cada modelo
app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/usuarios-admin', usuarioAdminRoutes);

// Variables de entorno
const PUERTO = process.env.PORT || 3000;

// Primero sincronizamos la base de datos y luego iniciamos el servidor
// sync() crea las tablas si no existen
database.sync()
  .then(() => {
    console.log("Conexión a la base de datos MySQL establecida correctamente y modelos sincronizados.");
    app.listen(PUERTO, () => {
      console.log("Servidor iniciado correctamente en el puerto:", PUERTO);
    });
  })
  .catch((error) => {
    console.error("Error al conectar con la base de datos:", error);
  });
