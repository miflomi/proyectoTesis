const Espacio = ({id, imagen, nombre, cupo, dias, horario, recursos, onEdit, onDelete}) => {
    return (

            <>
            <tr >
            <td><img src={imagen || "./img/cursoNuevo.png"} alt={nombre} width="50" /></td>
            <td>{nombre}</td>
            <td>{cupo}</td>
            <td>{dias}</td>
            <td>{horario}</td>
            <td>{recursos}</td>
            
            <td>
                <button className="btninsc" onClick={onEdit}>Editar</button>
                <button className="btn-delete" onClick={onDelete}>
          Eliminar</button>
            </td>
          </tr>
          </>

    )
}

export default Espacio