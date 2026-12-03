import express from 'express';
import { 
        crearInscripcion, 
        misInscripciones,
        eliminarInscripcion
    } from '../controllers/InscripcionController.js';
import { validarJWT } from '../middlewares/auth.js';
const router = express.Router();

router.post('/', validarJWT, crearInscripcion);
router.get('/', validarJWT, misInscripciones);
router.delete('/:id', validarJWT, eliminarInscripcion);

export default router;