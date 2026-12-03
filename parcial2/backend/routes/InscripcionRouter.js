import express from 'express';
import { 
        crearInscripcion, 
        misInscripciones,
        eliminarInscripcion
    } from '../controllers/InscripcionController.js';
import { validarJWT } from '../middlewares/auth.js';
const router = express.Router();

router.get('/', crearInscripcion);
router.get('/mis-inscripciones', validarJWT, misInscripciones);
router.get('/:id', validarJWT, eliminarInscripcion);

export default router;