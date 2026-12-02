import Navbar from './Navbar.js';
import Footer from './Footer.js';

const AboutPage = async () => {
  app.style.alignItems = 'center';
  view(`
    ${ Navbar() }
    <div class="container py-5">
      <div class="row justify-content-center align-items-center">
        <div class="col-md-7">
          <div class="bg-dark py-4 px-5 mb-4 shadow">
            <h2 class="text-uppercase fs-3 mb-3">¿Que es una cotización?</h2>
            <p>La cotización es la acción o efecto de cotizar algo, algunas, muchas o pocas cosas. Aquel documento o información que el departamento de compras usa en una negociación. Es un documento informativo que no genera registro contable. Cotización es la acción y efecto de cotizar. <a target="_blank" href="https://es.wikipedia.org/wiki/Cotizaci%C3%B3n">Wikipedia</a></p>
          </div>

          <div class="bg-dark py-4 px-5 shadow">
            <h2 class="text-uppercase fs-3 mb-3">¿Como utilizar?</h2>
            <ul class="list-group">
              <li class="list-group-item">Cree una cuenta (con datos de ejemplo).</li>
              <li class="list-group-item">Inicie sesión.</li>
              <li class="list-group-item">Ya puede ver el top list y filtrar por su moneda.</li>
              <li class="list-group-item">También tenemos el apartado de cotizar.</li>
            </ul>
          </div>
        </div>
        <div class="col-md-5">
          <img src="/assets/images/1.svg" class="img-fluid">
        </div>
      </div>
    </div>
    ${ Footer() }
  `);
}

export default AboutPage;