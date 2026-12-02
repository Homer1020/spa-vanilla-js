import Navbar from './Navbar.js';
import Footer from './Footer.js';
import { getUsers, saveUsers, logUser } from '../helpers/auth.js';

const RegisterForm = () => {
	view(`
		${ Navbar() }
		<div class="container">
			<div class="row justify-content-center">
				<div class="col-md-4">
					<div id="messages">
					</div>
					<div class="card card-body shadow">
						<img class="rounded-circle mx-auto mb-3 d-block" src="/assets/images/anonymous.png" style="width: 90px;">
						<h2 class="card-text fs-4 text-center">Crear Cuenta</h2>
						<form action="#" id="form" novalidate>
							<div class="mb-3">
								<label for="username" class="form-label">Nombre de usuario</label>
								<input type="text" id="username" class="form-control" required pattern="[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$" placeholder="ingrese un nombre de usuario (solo letras)">
								<div class="invalid-feedback"></div>
							</div>
							<div class="mb-3">
								<label for="email" class="form-label">Correo electrónico</label>
								<input type="email" id="email" class="form-control" required placeholder="Ingrese su correo electrónico">
								<div class="invalid-feedback"></div>
							</div>
							<div class="mb-3">
								<label for="username" class="form-label">Contraseña</label>
								<input type="password" id="password" class="form-control" required minlength="8" placeholder="Ingrese una contraseña (minimo 8 caracteres)">
								<div class="invalid-feedback"></div>
							</div>
							<input type="submit" value="Crear cuenta" class="btn btn-primary">
						</form>
					</div>
				</div>
			</div>
		</div>
		${ Footer() }
	`);


	const form = document.getElementById('form'),
		  username = document.getElementById('username'),
	      email = document.getElementById('email'),
		  password = document.getElementById('password');
	
	const regUserName = /^[A-Za-zÑñÁáÉéÍíÓóÚúÜü\s]+$/;
	const regUserEmail = /^[a-z0-9]+(\.[_a-z0-9]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*(\.[a-z]{2,15})$/;

	form.addEventListener('submit', e => {
		e.preventDefault()
		if (!form.checkValidity()) {
			e.stopPropagation()
			if(!regUserEmail.test(email.value)) email.nextElementSibling.textContent = 'Ingrese un correo valido';
			if(!regUserName.test(username.value)) username.nextElementSibling.textContent = 'Solo se admiten letras letras';
			if(password.value.length < 8) password.nextElementSibling.textContent = 'Ingrese una contraseña de minimo 8 caracteres';
		}
		else
		{
			const users = getUsers();

			let exist = users.some(user => user.email === email.value)
			if(exist) {
				showMessages({
					type: 'danger',
					wrapper: '#messages',
					text: 'Este correo ya está registrado',
					timeToHide: 3000
				});
				form.reset();
				return false;
			}

			const newUser = {
				username: username.value,
				email: email.value,
				password: password.value
			}

			users.push(newUser);
			saveUsers(users);
			logUser(newUser);
		}

		form.classList.add('was-validated')
	});
}

export default RegisterForm;