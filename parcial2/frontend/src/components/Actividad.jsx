const Actividad = ({id, imagen, nombre, categoria, profesor, dias, horario, cupo, costo, onEdit, onDelete}) => {
    return (

            <>
            <tr >
            <td><img src={imagen || "./img/cursoNuevo.png"} alt={nombre} width="30" /></td>
            <td>{nombre}</td>
            <td>{categoria}</td>
            <td>{profesor}</td>
            <td>{dias}</td>
            <td>{horario}</td>
            <td>{cupo}</td>
            <td>$ {costo}</td>
            

            <td>
                <button className="btninsc" onClick={onEdit}>Editar</button>
                <button className="btn-delete" onClick={onDelete}>
          Eliminar</button>
            </td>
          </tr>
          </>

    )
}

export default Actividad