// Helpers Globales
window.app = document.getElementById('app');
window.view = html => app.innerHTML = html;
window.auth = () => {
	const user = localStorage.getItem('user');
	return user ? JSON.parse(user) : false;
}
window.showMessages = ({ wrapper, type, text, timeToHide }) => {
	const alertsWrapper = document.querySelector(wrapper);
	const alert = `
	<div class="alert alert-${type} mb-3" role="alert">
	  ${text}
	</div>`;
	alertsWrapper.innerHTML = alert;
	if (typeof timeToHide === 'number') {
		setTimeout(() => {
			alertsWrapper.innerHTML = '';
		}, timeToHide);
	}
}

app.style.height = '100vh';
app.style.display = 'grid';
app.style.gridTemplateRows = 'auto 1fr auto';

import Router from './Router.js';
import Navbar from './components/Navbar.js';
import Footer from './components/Footer.js';
import LoginForm from './components/LoginForm.js';
import RegisterForm from './components/RegisterForm.js';
import Dashboard from './components/Dashboard.js';
// import AboutPage from './components/AboutPage.js';
import AccountPage from './components/AccountPage.js';
import Cotizador from './components/Cotizador.js';
import { deleteUser } from './helpers/auth.js';

Router.get('/', () => {
	if (auth()) {
		Dashboard();
		return;
	}
	Router.redirect('#/login');
});

// Router.get('about', () => {
// 	return AboutPage();
// });

Router.get('login', () => {
	app.style.alignItems = 'center'
	if (!auth()) {
		return LoginForm();
	}
	Router.redirect('#/');
});

Router.get('register', () => {
	app.style.alignItems = 'center'
	if (!auth()) {
		return RegisterForm();
	}
	Router.redirect('#/');
});

Router.get('account', () => {
	return AccountPage();
});

Router.get('cotizador', () => {
	return Cotizador();
});

Router.get('logout', () => {
	if (confirm('¿Seguro que quieres salir?')) {
		localStorage.setItem('user', null);
		Router.redirect('#/login');
	}
})

Router.get('delete-account', () => {
	if (confirm('¿Seguro que quiere eliminar su cuenta?')) {
		deleteUser(auth().email);
	}
})

Router.error404View = () => {
	app.style.alignItems = 'center'
	return `
		${Navbar()}
		<div class="container mt-5">
			<h1>Error 404 - Página no encontrada</h1>
			<a href="${auth() ? '#/' : '#/login'}" class="btn btn-info app-link">${auth() ? 'Ir al home' : 'Sacarme de aquí'}</a>
		</div>
		${Footer()}
	`
}

Router.start();