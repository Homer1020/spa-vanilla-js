# SPA Criptomonedas

Aplicación web de una sola página (**SPA**) construida con **JavaScript Vanilla (ES Modules)** y **Bootstrap 5** para consultar el mercado de criptomonedas y realizar cotizaciones individuales.

## Características

- **Enrutamiento SPA por hash**: Navegación sin recarga de página mediante `assets/js/router.js` (`#/`, `#/login`, `#/register`, `#/cotizador`, `#/account`, `#/logout`, `#/delete-account` y manejo de error 404).
- **Gestión de usuarios con `localStorage`**: Registro de cuentas, inicio/cierre de sesión, vista de perfil y eliminación de cuenta (sin backend).
- **Dashboard (`#/`)**:
  - Listado paginado de criptomonedas ordenadas por capitalización de mercado (10 por página).
  - Muestra nombre, símbolo, precio actual, `% Chg` (24h), precio más alto y precio más bajo.
  - Selector de divisa (`EUR`, `USD`, `MXN`, `VES`, `GBP`, `COP`).
  - Opción para imprimir la tabla de resultados.
- **Cotizador (`#/cotizador`)**:
  - Formulario con validación para seleccionar divisa y criptomoneda (`BTC`, `ETH`, `USDT`, `BNB`, `BUSD`, `DOGE`).
  - Muestra precio actual, mejor oferta de compra (*Bid*), mejor oferta de venta (*Ask*), volumen 24h y fecha de la última operación.
  - Conversión a bolívares (`VES`) tomando como referencia la tasa de DolarToday sobre el par en `USD`.

## Tecnologías utilizadas

- **HTML5** y **CSS3** (incluye animación de carga en `assets/css/style.css`).
- **JavaScript ES6+ (ES Modules)** sin frameworks ni empaquetadores.
- **Bootstrap 5** y **Popper.js** (incluidos en `assets/css/` y `assets/js/vendor/`).
- **SweetAlert2** (cargado vía CDN en `index.html`).

## APIs consumidas

| Funcionalidad | Proveedor | Endpoint |
| --- | --- | --- |
| Top de criptomonedas | CoinGecko | `https://api.coingecko.com/api/v3/coins/markets` |
| Cotización por par | Coinbase Exchange | `https://api.exchange.coinbase.com/products/{crypto}-{coin}/ticker` |
| Tasa referencial `VES` | DolarToday | `https://s3.amazonaws.com/dolartoday/data.json` |

## Estructura del proyecto

```text
spa-homer/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   ├── bootstrap.min.css
    │   └── style.css
    ├── images/
    │   ├── 1.svg
    │   ├── 2.svg
    │   ├── anonymous.png
    │   ├── iujo.gif
    │   └── logo.svg
    └── js/
        ├── app.js
        ├── env.js
        ├── router.js
        ├── components/
        │   ├── aboutpage.js
        │   ├── accountpage.js
        │   ├── cotizador.js
        │   ├── dashboard.js
        │   ├── footer.js
        │   ├── loader.js
        │   ├── loginform.js
        │   ├── navbar.js
        │   └── registerform.js
        ├── helpers/
        │   ├── auth.js
        │   └── cryptoapi.js
        └── vendor/
            ├── bootstrap.min.js
            └── popper.min.js
```

## Cómo ejecutar el proyecto

Dado que la aplicación utiliza módulos de JavaScript (`type="module"`) y rutas absolutas para algunos recursos (`/assets/...`), debes servir el proyecto desde un servidor HTTP local en la raíz del repositorio (no abriendo `index.html` directamente con `file://`):

```bash
# Opción 1: Python
python -m http.server 8080

# Opción 2: Node.js
npx serve .
```

También puedes usar la extensión **Live Server** de VS Code abriendo `index.html`. Luego accede a `http://localhost:8080` en tu navegador.

## Notas

- La autenticación y el almacenamiento de usuarios se gestionan únicamente en el navegador mediante `localStorage` (fines educativos/demostrativos; las contraseñas se guardan en texto plano en el navegador).
- En sistemas de archivos sensibles a mayúsculas/minúsculas (Linux/macOS o servidores de despliegue), verifica que la capitalización de los `import` coincida exactamente con los nombres de archivo en `assets/js/`.
