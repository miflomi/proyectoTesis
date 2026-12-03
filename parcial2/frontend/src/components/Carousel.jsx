import Carousel from 'react-bootstrap/Carousel';

function CarouselFirst() {
  return (
    <Carousel data-bs-theme="dark">
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="../public/img/centro1.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h5>Instalaciones</h5>
          <p>Canchas</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="../public/img/centro2.jpg"
          alt="Second slide"
        />
        <Carousel.Caption>
          <h5>Instalaciones</h5>
          <p>Canchas</p>
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
        <img
          className="d-block w-100"
          src="../public/img/centro3.jpg"
          alt="Third slide"
        />
        <Carousel.Caption>
          <h5>Instalaciones</h5>
          <p>
            Canchas
          </p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CarouselFirst;