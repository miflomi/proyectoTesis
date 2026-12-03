import mongoose from 'mongoose';
const Schema = mongoose.Schema;

const esquema = new Schema({
    nombreUsuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Usuario',
        required: [true, "Falta el campo nombre"]
    },
    cursoId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Actividad',
        required: true
    },
    fechaInscripcion: {
      type: Date,
      default: Date.now
    },
    rol: {
        type: String,
        enum: ['admin', 'deportista', 'profesor'],
        default: 'deportista'
    },
    tel: Number,
    created: {
        type: Date,
        default: Date.now
    },
},
    {
    timestamps: true,
    }
);

const Inscripcion = mongoose.model('Inscripcion', esquema);

export default Inscripcion;