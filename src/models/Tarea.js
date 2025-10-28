import mongoose from "mongoose";

const tareaSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: true,
            trim: true,
        },
        descripcion: {
            type: String,
            trim: true,
        },
        estado: {
            type: String,
            enum: ["pendiente", "en progreso", "completada"],
            default: "pendiente",
        },
        prioridad: {
            type: String,
            enum: ["baja", "media", "alta"],
            default: "media",
        },
        usuario: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
    },
    { timestamps: true }
);

const Tarea = mongoose.model("Tarea", tareaSchema);

export default Tarea;
