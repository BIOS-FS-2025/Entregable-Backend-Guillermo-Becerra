import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

dotenv.config();

const app = express();

// Middleware para interpretar JSON
app.use(express.json());

import authRoutes from "./routes/authRoutes.js";

// Rutas
app.use("/api/auth", authRoutes);

// Conectar a la base de datos
connectDB();

// Ruta simple de prueba
app.get("/", (req, res) => {
    res.json({ mensaje: "API de Tareas funcionando 🚀" });
});

// Salud
app.get('/api/health', (req, res) => {
    res.status(200).json({ message: 'OK' })
})

// Ruta protegida de prueba
import { verifyToken } from "./middlewares/authMiddleware.js";

app.get("/api/privado", verifyToken, (req, res) => {
    res.json({ mensaje: `Bienvenido, usuario ${req.user.email}` });
});

// Ruta Tareas

import tareaRoutes from "./routes/tareaRoutes.js";

app.use("/api/tareas", tareaRoutes);

// Puerto
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`✅ Servidor corriendo en el puerto ${PORT}`);
});
