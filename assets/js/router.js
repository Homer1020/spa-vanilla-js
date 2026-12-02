import { URL_PATH } from './env.js';

class Router
{
	static routes = [];
	static error404View = 'error 404';

	static get(route, cb)
	{
		Router.routes.push({ route, cb });
	}

	static parseRoute = (route = '') => route === '/' ? '#/' : `#/${route}`

	static start(r)
	{
		let PATH = r ? r : URL_PATH;
		let error404 = true;
		Router.routes.forEach(({ route, cb }) => {
			if(PATH === '' && Router.parseRoute(route) === '#/') { cb(); error404 = false; }
			else if(PATH === Router.parseRoute(route)) { cb(); error404 = false; }
		})
		if(error404)
		{
			document.querySelector('#app').innerHTML = Router.error404View()
		}
	}

	static refresh(route)
	{
		Router.start(route)
	}

	static redirect(to)
	{
		location.hash = to;
		Router.refresh(to)
	}
}

/**
 * EVENTOS PARA NAVEGACIÓN SPA
 */
document.addEventListener('click', e => {
	const tg = e.target;
	if(tg.classList.contains('app-link') || tg.parentElement.classList.contains('app-link')) {
		let hash = tg.hash || tg.parentElement.hash;
		e.preventDefault();
		Router.redirect(hash);
	};
})

export default Router;