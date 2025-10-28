import express from "express";
import {
    crearTarea,
    obtenerTareas,
    obtenerTareaPorId,
    actualizarTarea,
    eliminarTarea,
} from "../controllers/tareaController.js";
import { verifyToken } from "../middlewares/authMiddleware.js";

const router = express.Router();

// CRUD de tareas
router.post("/", verifyToken, crearTarea);
router.get("/", verifyToken, obtenerTareas);
router.get("/:id", verifyToken, obtenerTareaPorId);
router.put("/:id", verifyToken, actualizarTarea);
router.delete("/:id", verifyToken, eliminarTarea);

export default router;
