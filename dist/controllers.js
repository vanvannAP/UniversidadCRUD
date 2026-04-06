"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteEstudiante = exports.updateEstudiante = exports.createEstudiante = exports.getEstudiantes = void 0;
const db_1 = require("./db");
const getEstudiantes = async (req, res) => {
    try {
        const result = await db_1.pool.query("SELECT * FROM estudiantes ORDER BY id");
        res.json(result.rows);
    }
    catch (error) {
        res.status(500).json({ message: "Error obteniendo estudiantes", error });
    }
};
exports.getEstudiantes = getEstudiantes;
const createEstudiante = async (req, res) => {
    try {
        const { nombre, apellido, pais, edad, email, telefono, carrera } = req.body;
        const result = await db_1.pool.query(`INSERT INTO estudiantes (nombre, apellido, pais, edad, email, telefono, carrera)
       VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *`, [nombre, apellido, pais, edad, email, telefono, carrera]);
        res.status(201).json(result.rows[0]);
    }
    catch (error) {
        res.status(500).json({ message: "Error insertando estudiante", error });
    }
};
exports.createEstudiante = createEstudiante;
const updateEstudiante = async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, apellido, pais, edad, email, telefono, carrera } = req.body;
        const result = await db_1.pool.query(`UPDATE estudiantes SET
        nombre = $1, apellido = $2, pais = $3, edad = $4,
        email = $5, telefono = $6, carrera = $7
       WHERE id = $8 RETURNING *`, [nombre, apellido, pais, edad, email, telefono, carrera, id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Estudiante no encontrado" });
        }
        res.json(result.rows[0]);
    }
    catch (error) {
        res.status(500).json({ message: "Error actualizando estudiante", error });
    }
};
exports.updateEstudiante = updateEstudiante;
const deleteEstudiante = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await db_1.pool.query("DELETE FROM estudiantes WHERE id = $1 RETURNING *", [id]);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: "Estudiante no encontrado" });
        }
        res.json({ message: "Estudiante eliminado" });
    }
    catch (error) {
        res.status(500).json({ message: "Error eliminando estudiante", error });
    }
};
exports.deleteEstudiante = deleteEstudiante;
