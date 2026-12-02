import Navbar from './Navbar.js';
import Footer from './Footer.js';
import { getUser, logUser } from '../helpers/auth.js';

const LoginForm = e => {
	view(`
		${ Navbar() }
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-md-4">
					<div id="messages"></div>
					<div class="card card-body shadow">
						<img class="rounded-circle mx-auto mb-3 d-block" src="/assets/images/anonymous.png" style="width: 90px;">
						<h2 class="card-text fs-4 text-center">Iniciar Sesión</h2>
						<form action="#" id="loginform" novalidate>
							<div class="mb-3">
								<label for="email" class="form-label">Correo electrónico</label>
								<input type="email" id="email" class="form-control" required placeholder="Ingrese su  de correo electrónico">
								<div class="invalid-feedback"></div>
							</div>
							<div class="mb-3">
								<label for="password" class="form-label">Contraseña</label>
								<input type="password" id="password" class="form-control" required minlength="8" placeholder="Ingrese su contraseña">
								<div class="invalid-feedback"></div>
							</div>
							<input type="submit" value="Iniciar sesión" class="btn btn-primary">
						</form>
					</div>
				</div>
			</div>
		</div>
		${ Footer() }
	`);

	const form = document.getElementById('loginform'),
		  email = document.getElementById('email'),
		  password = document.getElementById('password');
	
	const regUserEmail = /^[a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,15})$/;

	form.addEventListener('submit', e => {
		e.preventDefault()
		if (!form.checkValidity()) {
			e.stopPropagation()
			if(!regUserEmail.test(email.value)) email.nextElementSibling.textContent = 'Ingrese un correo valido';
			if(password.value.length < 8) password.nextElementSibling.textContent = 'Ingrese una contraseña de minimo 8 caracteres';
		}
		else
		{
			const backUser = getUser(email);
			if(!backUser) {
				showMessages({
					type: 'danger',
					wrapper: '#messages',
					text: 'Este correo no está registrado, cree una cuanta',
					timeToHide: 3000
				});
				form.reset();
				return false;
			}

			if(backUser.password !== password.value)
			{
				showMessages({
					type: 'danger',
					wrapper: '#messages',
					text: 'Contraseña incorrecta',
					timeToHide: 3000
				});
				return false;
			}
			logUser(backUser);
		}

		form.classList.add('was-validated')
	});
}

export default LoginForm;