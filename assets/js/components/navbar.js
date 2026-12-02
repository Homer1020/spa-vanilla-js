const Navbar = () => `
	<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
	  <div class="container">
	    <a class="navbar-brand app-link" href="#/">
				<img src="/assets/images/logo.svg" alt="Logo IUJO" width="150">
			</a>
	    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup" aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
	      <span class="navbar-toggler-icon"></span>
	    </button>
	    <div class="collapse navbar-collapse" id="navbarNavAltMarkup">
	      <ul class="navbar-nav ms-auto">
	        ${!auth() ? `
			        <li class="nav-item">
								<a class="nav-link app-link" href="#/login">Login</a>
							</li>
			        <li class="nav-item">
								<a class="nav-link app-link" href="#/register">Register</a>
							</li>
		        `
		:
		`
						<li class="nav-item">
							<a class="nav-link app-link" href="#/">Dashboard</a>
						</li>
						<li class="nav-item">
							<a class="nav-link app-link" href="#/cotizador">Cotizador de Cryptos</a>
						</li>
						<li class="nav-item dropdown ms-2">
							<a class="btn btn-info dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
								${auth().username}
							</a>
							<ul class="dropdown-menu dropdown-menu-lg-end">
								<li><a class="dropdown-item app-link" href="#/account">Mi Cuenta</a></li>
								<li><a class="dropdown-item app-link" href="#/logout">Cerrar Sesión</a></li>
							</ul>
						</li>
						`
	}
	      </ul>
	    </div>
	  </div>
	</nav>
`;

export default Navbar;