import { Router } from "express";
import usuarioController from "../controllers/usuárioController.js";

const usuarioRoutes = Router();

usuarioRoutes.post('/', usuarioController.criar);
usuarioRoutes.put('/:id', usuarioController.login);

export default usuarioRoutes;

