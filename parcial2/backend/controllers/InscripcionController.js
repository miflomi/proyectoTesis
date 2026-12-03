import Inscripcion from '../models/InscripcionModel.js';
import Actividad from '../models/ActividadModel.js';

export const crearInscripcion = async (req, res) => {
    try {
        const usuario = req.userId; // 👈 Viene directo de tu validarJWT
        const { actividad } = req.body;

        const actividadExiste = await Actividad.findById(actividad);
        if (!actividadExiste) {
            return res.status(404).json({ msg: 'La actividad no existe' });
        }

        const yaInscripto = await Inscripcion.findOne({ usuario, actividad });
        if (yaInscripto) {
            return res.status(400).json({ msg: 'Ya estás inscripto en esta actividad' });
        }

        const nuevaInscripcion = new Inscripcion({ usuario, actividad });
        await nuevaInscripcion.save();

        res.status(201).json({ msg: 'Inscripción creada', data: nuevaInscripcion });
    } catch (error) {
        res.status(500).json({ msg: 'Error al crear inscripción', error: error.message });
    }
};

export const misInscripciones = async (req, res) => {
    try {
        const inscripciones = await Inscripcion.find({ usuario: req.userId })
            .populate('actividad');

        res.json(inscripciones);
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener inscripciones', error: error.message });
    }
};

export async function eliminarInscripcion(_id){
    return await Inscripcion.findByIdAndDelete(_id)
}