import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import tareaRoutes from "./routes/tareaRoutes.js";
import { verifyToken } from "./middlewares/authMiddleware.js";

// Cargar variables de entorno
dotenv.config();

// Inicializar aplicación
const app = express();

// Middleware para interpretar JSON
app.use(express.json());

// Conectar a la base de datos
connectDB();

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/tareas", tareaRoutes);


// Ruta pública de prueba
app.get("/", (req, res) => {
    res.json({ mensaje: "API de Tareas funcionando 🚀" });
});

// Ruta de Salud
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'OK' })
})

// Ruta protegida de prueba
app.get("/api/privado", verifyToken, (req, res) => {
    res.json({ mensaje: `Bienvenido, usuario ${req.user.email}` });
});

// Puerto y arranque del servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
});
