const Curso = ({id, imagen, nombre, categoria, profesor, dias, horario, costo, onInscripcion, onDesinscripcion}) => {
    return (

            <>
            <tr >
            <td><img src={imagen || "./img/cursoNuevo.png"} alt={nombre} width="30" /></td>
            <td>{nombre}</td>
            <td>{categoria}</td>
            <td>{profesor}</td>
            <td>{dias}</td>
            <td>{horario}</td>
            <td>$ {costo}</td>
            

            <td>
                <button className="btninsc" onClick={onInscripcion}>Inscribir</button>
                <button className="btninsc" onClick={onDesinscripcion}>Desinscribir</button>
            </td>
          </tr>
          </>

    )
}

export default Curso