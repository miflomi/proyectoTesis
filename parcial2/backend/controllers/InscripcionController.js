import Inscripcion from '../models/InscripcionModel.js';
import Actividad from '../models/ActividadModel.js';

export const crearInscripcion = async (req, res) => {
    try {
        const usuario = req.userId; 
        const { actividad } = req.body;
        console.log(actividad, usuario)
        const actividadExiste = await Actividad.findById(actividad);
        if (!actividadExiste) {
            return res.status(404).json({ msg: 'La actividad no existe' });
        }

        const yaInscripto = await Inscripcion.findOne({ usuario, actividad });
        if (yaInscripto) {
            return res.status(400).json({ msg: 'Ya estás inscripto en esta actividad' });
        }

        const nuevaInscripcion = new Inscripcion({ nombreUsuario: usuario, cursoId: actividad });
        await nuevaInscripcion.save();

        res.status(201).json({ msg: 'Inscripción creada', data: nuevaInscripcion });
    } catch (error) {
        console.error(error)
        res.status(500).json({ msg: 'Error al crear inscripción', error: error.message });
    }
};

export const misInscripciones = async (req, res) => {
    try {
        const inscripciones = await Inscripcion.find({ nombreUsuario: req.userId })
           .populate('cursoId');

        res.json(inscripciones);
    } catch (error) {
        res.status(500).json({ msg: 'Error al obtener inscripciones', error: error.message });
    }
};

export const eliminarInscripcion= async(  req, res) => {
    try {

         const _id = req.params.id;
        console.log({_id})
        const result = await Inscripcion.findOneAndDelete(_id);

        return res.json({msg: 'Inscripción eliminada', result});
    } catch (error) {
        res.status(500).json({ msg: 'Error al eliminiar la inscripciones', error: error.message });
        
    }

}