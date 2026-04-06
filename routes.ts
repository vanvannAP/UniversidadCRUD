import express from "express";
import {
  getEstudiantes,
  createEstudiante,
  updateEstudiante,
  deleteEstudiante
} from "./controllers";

export const router = express.Router();

router.get("/estudiantes", getEstudiantes);
router.post("/estudiantes", createEstudiante);
router.put("/estudiantes/:id", updateEstudiante);
router.delete("/estudiantes/:id", deleteEstudiante);
