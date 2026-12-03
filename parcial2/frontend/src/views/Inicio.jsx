import CardCursos from "../components/CardCursos";
import miFondo1 from '../assets/fondos/fondo1.jfif'
import Carousel from '../components/Carousel';

const Inicio = () => {

    const miFondo = {
        backgroundImage: `url(${miFondo1})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgrounsRepeat: 'no-repeat',
        width: '100%',
        height: '100vh'
    };

    return(
        <>
        <div className="">
        {/* <h1>HOME del CLUB</h1> */}
        <Carousel/>
        </div>
        

        <div>
            {/* <img src={imgUrl} alt="fondo" /> */}
        </div>

        <CardCursos/>



        </>
    )
}

export default Inicio