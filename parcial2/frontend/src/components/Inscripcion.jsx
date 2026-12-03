import { useState, useEffect, useContext } from 'react'
import { AuthContext  } from '../context/AuthContext'



const endPoint = 'https://apiclub.onrender.com/api/inscripciones';
/* const { token } = useContext( AuthContext ); */

      /* console.log(token) */

/*       useEffect( () => {
        const option = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }

        fetch(endPoint, option).then(resp => resp.json() )
        .then( json => {
        console.log(json);

        setActividades(json.data)
        }).catch(error => {
          console.error(error);
          alert('Error con el Servidor')
        })

      }, [])
    
    
      const estadoInicial = {
  nombre: '',
  categoria: '',
  profesor: '',
  dias: '',
  horario: '',
  costo: '',
  imagen: ''
};

const [actividad, setActividad] = useState(estadoInicial);
const [actividades, setActividades] = useState([]);
const [editActividad, setEditActividad] = useState(null);

const onChange = (event) => {
  const { name, value } = event.target;
  setActividad((a) => ({ ...a, [name]: value }));
}; */
////

const obtenerInscripciones = async () => {

  const res = await fetch(endPoint);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al obtener inscripciones');
  return data;
};

 const inscribirAlumno = async (datos) => {
  const res = await fetch(endPoint, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(actividad)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al inscribir');
  return data;
};

 const desinscribirAlumno = async (id) => {
  const res = await fetch(`${endPoint}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al desinscribir');
  return data;
};

export {inscribirAlumno, obtenerInscripciones, desinscribirAlumno};