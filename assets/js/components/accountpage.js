import Navbar from './Navbar.js';
import Footer from './Footer.js';

const AccountPage = async () => {
  app.style.alignItems = 'center';
  view(`
    ${ Navbar() }
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-md-7">
          <h2 class="text-uppercase fs-5 mb-3">Datos de la cuenta</h2>
          <ul class="list-group mb-3">
            <li class="list-group-item">Nombre de usuario: ${ auth().username }</li>
            <li class="list-group-item">Correo electrónico: ${ auth().email }</li>
          </ul>
          <a href="#/delete-account" class="btn btn-danger app-link">Eliminar Cuenta</a>
        </div>
      </div>
    </div>
    ${ Footer() }
  `);
}

export default AccountPage;