import Tarea from "../models/Tarea.js";

// Crear tarea (PROTEGIDA)
export const crearTarea = async (req, res) => {
    try {
        const { titulo, descripcion, estado, prioridad } = req.body;

        if (!titulo) {
            return res.status(400).json({ error: "El título es obligatorio" });
        }

        const nuevaTarea = new Tarea({
            titulo,
            descripcion,
            estado,
            prioridad,
            usuario: req.user.id, // viene del middleware JWT
        });

        await nuevaTarea.save();
        res.status(201).json(nuevaTarea);
    } catch (error) {
        res.status(500).json({ error: "Error al crear tarea" });
    }
};

// Obtener todas las tareas del usuario (PROTEGIDA)
export const obtenerTareas = async (req, res) => {
    try {
        const tareas = await Tarea.find({ usuario: req.user.id }).sort({ createdAt: -1 });
        res.json(tareas);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener tareas" });
    }
};

// Obtener tarea por ID (PROTEGIDA)
export const obtenerTareaPorId = async (req, res) => {
    try {
        const tarea = await Tarea.findOne({ _id: req.params.id, usuario: req.user.id });

        if (!tarea) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        res.json(tarea);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener la tarea" });
    }
};

// Actualizar tarea (PROTEGIDA)
export const actualizarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findOneAndUpdate(
            { _id: req.params.id, usuario: req.user.id },
            req.body,
            { new: true }
        );

        if (!tarea) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        res.json(tarea);
    } catch (error) {
        res.status(500).json({ error: "Error al actualizar la tarea" });
    }
};

// Eliminar tarea (PROTEGIDA)
export const eliminarTarea = async (req, res) => {
    try {
        const tarea = await Tarea.findOneAndDelete({
            _id: req.params.id,
            usuario: req.user.id,
        });

        if (!tarea) {
            return res.status(404).json({ error: "Tarea no encontrada" });
        }

        res.json({ mensaje: "Tarea eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ error: "Error al eliminar la tarea" });
    }
};
