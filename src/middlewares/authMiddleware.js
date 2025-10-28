import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ error: "Token no proporcionado o inválido" });
        }

        const token = authHeader.split(" ")[1];

        // Verificar token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Guardar info del usuario en la request
        req.user = decoded;

        next(); // continuar al siguiente middleware/controlador
    } catch (error) {
        res.status(401).json({ error: "Token inválido o expirado" });
    }
};
