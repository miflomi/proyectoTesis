import React, {useState} from "react";

function SubirImagen() {
  const [archivo, setArchivo] = useState(undefined);
  const [vistaPrevia, setVistaPrevia] = useState('');
  const [cargando, setCargando] = useState(false);


  const alCambiarArchivo = (e) => {
    const archivoSeleccionado = e.target.files[0];
    if (archivoSeleccionado) {
      setArchivo(archivoSeleccionado);
      
      setVistaPrevia(URL.createObjectURL(archivoSeleccionado));
    }
  };

  
  const alEnviar = async (e) => {
    e.preventDefault();
    if (!archivo) return alert('Por favor, selecciona una imagen primero.');

    setCargando(true);

    
    const formData = new FormData();
    formData.append('imagen', archivo); 
     const endpoint = 'https://apiclub.onrender.com/api/actividades';
    // const endPoint = 'http://localhost:3000/api/actividades';
    try {
      const respuesta = await fetch(endPoint, {
        method: 'POST',
        body: formData, 
      });

      if (respuesta.ok) {
        const datos = await respuesta.json();
        alert('¡Imagen subida con éxito!');
        console.log(datos);
      } else {
        alert('Error al subir la imagen.');
      }
    } catch (error) {
      console.error('Error de red:', error);
      alert('Hubo un problema de conexión.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px'}}>
      {/* <p>Subir Imagen</p> */}
      <img src="./vectores/subirImg.png" alt="subir imagen" />
      <form onSubmit={alEnviar}>
        <input 
          type="file" 
          accept="imagen/*" 
          onChange={alCambiarArchivo} 
        />

        {vistaPrevia && (
          <div style={{ margin: '15px 0' }}>
            <p>Vista previa:</p>
            <img 
              src={vistaPrevia} 
              alt="Preview" 
              style={{ width: '100%', borderRadius: '8px' }} 
            />
          </div>
        )}


      </form>
    </div>
  );
}

export default SubirImagen;

