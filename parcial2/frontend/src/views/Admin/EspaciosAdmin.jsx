import { useState, useEffect, useContext } from 'react'
import { Table } from 'react-bootstrap'
import Espacio from '../../components/Espacio'
import Espacios from '../../components/Espacios'
import { AuthContext  } from '../../context/AuthContext'
import SubirImagen from '../../components/SubirImg.jsx'

const EspaciosAdmin = () => {
     const endPoint = 'https://apiclub.onrender.com/api/espacios';
    // const endPoint = 'http://localhost:3000/api/espacios'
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

        setEspacios(json.data)
        }).catch(error => {
          console.error(error);
          alert('Error con el Servidor')
        })

      }, [])
     

      const estadoInicial = {
  nombre: '',
  cupo: '',
  dias: '',
  horario: '',
  recursos: '',
  imagen: ''
};
      const [ espacio, setEspacio] = useState(estadoInicial);
      const [ espacios, setEspacios] = useState([]);
      const [editEspacio, setEditEspacio] = useState(null);
    
      const onChange = (event) => {
        const { name, value } = event.target;
      setEspacio( (a) => ({ ...a, [name]: value}));
       }
    
      const enviarSubmit = ( event ) => {
        event.preventDefault();
        if (!espacio.nombre.trim()) return; 
        
        if (editEspacio !== null) {
          const config = {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(espacio)
      }
    
      fetch(`${endPoint}/${editEspacio}`, config)
      .then((resp) => {
      if (!resp.ok) throw new Error('Error al actualizar');
      return resp.json();
      })
      .then(() => {
        const listaActualizada = espacios.map((item) =>
        item._id === editEspacio ? { ...item, ...espacio} : item );
          setEspacios (listaActualizada);
          setEditEspacio(null);
          setEspacio(estadoInicial);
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
        body: JSON.stringify(espacio)
      }
    
      fetch(endPoint, config).then(resp => resp.json())
      .then(json => {
        // console.log(json);
        const _id = json.data._id;
        const nueva = {_id, ...espacio};
    
        setEspacios([ ...espacios, nueva]);
        setEspacio(estadoInicial);
        console.table(espacios);
        console.log(nueva);
  
      }).catch(error => {
        console.error(error);
        alert('Error del Servidor al crear el espacio')
      })
        }
    
    }

///
const iniciarEdit = (item) => {
  setEditEspacio(item._id);
  // 3. Cargar las propiedades del item directamente en el formulario
  setEspacio({
    nombre: item.nombre,
    cupo: item.cupo,
    dias: item.dias,
    horario: item.horario,
    recursos: item.recursos,
    imagen: item.imagen
  });
};

const cancelarEdit = () => {
  setEditEspacio(null);
  setEspacio(estadoInicial); // 2. Resetear al objeto inicial
};

const eliminarEspacio = (_id) => {
  const config = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify(espacio)
  };

  fetch(`${endPoint}/${_id}`, config)
    .then((resp) => {
      if (!resp.ok) throw new Error('Error al eliminar');
      // Filtra la lista para quitar el elemento eliminado
      setEspacios((prev) => prev.filter((item) => item._id !== _id));
      
      // Si justo se estaba editando esa actividad, limpia el formulario
      if (editEspacio === _id) {
        cancelarEdit();
      }
    })
    .catch((error) => {
      console.error(error);
      alert('Error del servidor al eliminar el espacio');
    });
};


    return(
              <main>
                <h1>Espacios</h1>
        <form className='register actList' onSubmit={enviarSubmit}>
          <input
          onChange={ onChange }
          value={espacio.nombre}
          type="text"
          name="nombre"
          placeholder="Nuevo Espacio"
           />
           <input
          onChange={ onChange}
          value={espacio.cupo}
          type="number"
          name="cupo"
          placeholder="Cupo"
           />
           <input
          onChange={ onChange}
          value={espacio.dias}
          type="text"
          name="dias"
          placeholder="Días"
           />
           <input
          onChange={ onChange}
          value={espacio.horario}
          type="number"
          name="horario"
          placeholder="Horario"
           />
           <input
          onChange={ onChange}
          value={espacio.recursos}
          type="text"
          name="recursos"
          placeholder="Recursos"
           />
           <SubirImagen></SubirImagen>
           
           <button type="submit">{editEspacio !== null ? 'Guardar cambios' : 'Agregar'}</button>
           {editEspacio !== null && (<button type="button" onClick={cancelarEdit}>Cancelar</button>
          )}
           
           
        </form>
        <Espacios>
        <Table className="actList">
          <thead>
            <tr >
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Cupo</th>
              <th>Días</th>
              <th>Horario</th>
              <th>Recursos</th>
              <th>Admin</th>
            </tr>
            </thead>
        <tbody>

          {
          espacios.map( item =>( <Espacio key={item._id} imagen={item.imagen} nombre={item.nombre} cupo={item.cupo} dias={item.dias} horario={item.horario} recursos={item.recursos} onEdit={() => iniciarEdit(item)} onDelete={() => eliminarEspacio(item._id)}/>))
          }
     
          </tbody>
          </Table>
          </Espacios>
      </main>
    )
}

export default EspaciosAdmin
