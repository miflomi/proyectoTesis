import { useState, useEffect, useContext } from 'react'
import { AuthContext  } from '../context/AuthContext'



 const endPoint = 'https://apiclub.onrender.com/api/inscripciones';
// const endPoint = 'http://localhost:3000/api/inscripciones';

 //const { token } = useContext( AuthContext ); 

////

const obtenerInscripciones = async () => {

  const res = await fetch(endPoint);
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al obtener inscripciones');
  return data;
};

 const inscribirAlumno = async (datos,token) => {
  console.log('INscribir Alumno');
   //const { token } = useContext( AuthContext ); 
  console.log({token})  
  // datos = {id_user: 1 , id_actividad: 2 }
  const res = await fetch(endPoint, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(datos)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al inscribir');
  return data;
};

 const desinscribirAlumno = async (id, token) => {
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
