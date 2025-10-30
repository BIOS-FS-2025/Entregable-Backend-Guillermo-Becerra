import mongoose from "mongoose";
import Counter from "./Counter.js";

const tareaSchema = new mongoose.Schema(
    {
        id: {
            type: Number,
            unique: true
        },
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

// Contador de ID
tareaSchema.pre("save", async function (next) {
    if (this.isNew) {
        const counter = await Counter.findByIdAndUpdate(
            { _id: "tareas" },
            { $inc: { seq: 1 } },
            { new: true, upsert: true }
        );
        this.id = counter.seq;
    }
    next();
});

// Ocultar campos internos (_id, __v)
tareaSchema.set("toJSON", {
    transform: function (doc, ret) {
        delete ret._id;
        delete ret.__v;
        return ret;
    }
});

const Tarea = mongoose.model("Tarea", tareaSchema);

export default Tarea;
