import { useState, useEffect, useContext } from 'react'
import { Table } from 'react-bootstrap'
import Actividad from '../../components/Actividad'
import Actividades from '../../components/Actividades'
import { AuthContext  } from '../../context/AuthContext'
import SubirImagen from '../../components/SubirImg.jsx'

const CursosAdmin = () => {

      const endPoint = 'https://apiclub.onrender.com/api/actividades';
      const { token } = useContext( AuthContext );

      console.log(token)

      useEffect( () => {
        const option = {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }

        fetch(endPoint, option).then(resp => resp.json() )
        .then( json => {
        console.log(json);
/*         if( json.msg != 'Ok'){
          setActividades( []);
        } else {
        setActividades(json.data)
        } */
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
  cupo: '',
  costo: '',
  imagen: ''
};

const [actividad, setActividad] = useState(estadoInicial);
const [actividades, setActividades] = useState([]);
const [editActividad, setEditActividad] = useState(null);

const onChange = (event) => {
  const { name, value } = event.target;
  setActividad((a) => ({ ...a, [name]: value }));
};

const enviarSubmit = (event) => {
  event.preventDefault();
  // 1. Validar una propiedad string, no el objeto completo
  if (!actividad.nombre.trim()) return;

  if (editActividad !== null) {
  const config = {
    method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(actividad)
    };

    fetch(`${endPoint}/${editActividad}`, config)
    .then((resp) => {
      if (!resp.ok) throw new Error('Error al actualizar');
      return resp.json();
      })
      .then(() => {


    // 4. Esparcir las propiedades de 'actividad' (...actividad)
    const listaActualizada = actividades.map((item) =>
      item._id === editActividad ? { ...item, ...actividad } : item
    );
    setActividades(listaActualizada);
    setEditActividad(null);
    setActividad(estadoInicial); // 2. Resetear al objeto inicial
    })
    .catch((error) => {
      console.error(error);
      alert('Error del servidor al editar');
    });
  } else {
    const config = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(actividad)
    };

    fetch(endPoint, config)
      .then((resp) => resp.json())
      .then((json) => {
        const _id = json.data._id;
        const nueva = { _id, ...actividad };

        setActividades([...actividades, nueva]);
        setActividad(estadoInicial); // 2. Resetear al objeto inicial
      })
      .catch((error) => {
        console.error(error);
        alert('Error del Servidor al guardar la tarea');
      });
  }
};

const iniciarEdit = (item) => {
  setEditActividad(item._id);
  // 3. Cargar las propiedades del item directamente en el formulario
  setActividad({
    nombre: item.nombre,
    categoria: item.categoria,
    profesor: item.profesor,
    dias: item.dias,
    horario: item.horario,
    cupo: item.cupo,
    costo: item.costo,
    imagen: item.imagen
  });
};

const cancelarEdit = () => {
  setEditActividad(null);
  setActividad(estadoInicial); // 2. Resetear al objeto inicial
};

const eliminarActividad = (_id) => {
  const config = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(actividad)
  };

  fetch(`${endPoint}/${_id}`, config)
    .then((resp) => {
      if (!resp.ok) throw new Error('Error al eliminar');
      // Filtra la lista para quitar el elemento eliminado
      setActividades((prev) => prev.filter((item) => item._id !== _id));
      
      // Si justo se estaba editando esa actividad, limpia el formulario
      if (editActividad === _id) {
        cancelarEdit();
      }
    })
    .catch((error) => {
      console.error(error);
      alert('Error del servidor al eliminar la actividad');
    });
};

    return(
              <main>
                <h1>Cursos</h1>
        <form className='register actList' onSubmit={enviarSubmit}>
          <input
          onChange={ onChange }
          value={actividad.nombre}
          type="text"
          name="nombre"
          placeholder="Nueva Actividad"
           />
           <input
          onChange={ onChange}
          value={actividad.categoria}
          type="text"
          name="categoria"
          placeholder="Categoria"
           />
           <input
          onChange={ onChange}
          value={actividad.profesor}
          type="text"
          name="profesor"
          placeholder="Profesor/a"
           />
           <input
          onChange={ onChange}
          value={actividad.dias}
          type="text"
          name="dias"
          placeholder="Días"
           />
           <input
          onChange={ onChange}
          value={actividad.horario}
          type="number"
          name="horario"
          placeholder="Horario"
           />
           <input
          onChange={ onChange}
          value={actividad.cupo}
          type="number"
          name="cupo"
          placeholder="Cupo"
           />
           <input
          onChange={ onChange}
          value={actividad.costo}
          type="number"
          name="costo"
          placeholder="Arancel"
           />
           <SubirImagen></SubirImagen>
           
           <button type="submit">{editActividad !== null ? 'Guardar cambios' : 'Agregar'}</button>
           {editActividad !== null && (<button type="button" onClick={cancelarEdit}>Cancelar</button>
          )}
                     
        </form>
        <Actividades>
        <Table className="actList">
          <thead>
            <tr >
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Categoría</th>
              <th>Profesor</th>
              <th>Días</th>
              <th>Horario</th>
              <th>Cupo</th>
              <th>Costo</th>
              <th>Admin</th>
            </tr>
            </thead>
        <tbody>

          {
          actividades.map( item =>( <Actividad key={item._id} imagen={item.imagen} nombre={item.nombre} categoria={item.categoria} profesor={item.profesor} dias={item.dias} horario={item.horario} cupo={item.cupo} costo={item.costo} onEdit={() => iniciarEdit(item)} onDelete={() => eliminarActividad(item._id)} />
                    ))}
          </tbody>

          </Table>
          </Actividades>
      </main>
    );
}

export default CursosAdmin