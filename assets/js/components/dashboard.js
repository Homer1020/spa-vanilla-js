import Navbar from './Navbar.js';
import Footer from './Footer.js';
import Loader from './Loader.js';
import * as cryptoAPI from '../helpers/cryptoApi.js';

let html;
let coinCode = 'EUR';
let page = 1;

const MAX_PAGES = 3;

const showMessage = ({ type = 'error', message = 'Ocurrió un error' }) => {
  document.querySelector('tbody').innerHTML = `
    <td colspan="5">
      <div class="my-1 alert ${type == 'error' ? 'alert-danger' : 'alert-success'}">
        ${message}
      </div>
    </td>
    `;
}

const Dashboard = async () => {
  app.style.alignItems = '';
  view(`
    ${Navbar()}
    <div class="container py-5">
      <div class="row justify-content-center">
        <div class="col-9">
          <h1 class="fs-4 text-uppercase">TopList Cryptomonedas</h1>
          <p class="mb-3 text-uppercase text-white-50" id="page">Página: ${page} de ${MAX_PAGES}</p>
          <div class="mb-3 d-flex justify-content-end align-items-center" id="toolbar">
            <div class="d-flex align-items-center me-4">
              <label for="coin" class="form-label text-uppercase me-3 mb-0" style="white-space: nowrap;">Ver precio en</label>
              <select id="coin" class="form-select" style="max-width: 300px">
                <option value="EUR">Euros</option>
                <option value="USD">Dolares</option>
                <option value="MXN">Pesos Méxicanos</option>
                <option value="VES">Bolivares</option>
                <option value="GBP">Libra Esterlina</option>
                <option value="COP">Peso Colombiano</option>
              </select>
            </div>
            <a href="#/" class="btn btn-success disabled" id="imprimir" disabled>Imprimir Datos</a>
          </div>
          <table class="table table-striped table-bordered mb-0">
            <thead class="table-dark">
              <tr>
                <th class="text-uppercase">Cryptomoneda</th>
                <th class="text-uppercase">Precio Actual</th>
                <th class="text-uppercase">% Chg</th>
                <th class="text-uppercase">Precio + alto</th>
                <th class="text-uppercase">Precio + bajo</th>
              </tr>
            </thead>
            <tbody>
              <td colspan="5">
                <div class="d-flex justify-content-center">
                  ${Loader}
                </div>
              </td>
            </tbody>
          </table>

          <nav class="mt-3" id="pagination">
            <ul class="pagination">
              <li class="page-item ${page <= 1 ? 'disabled' : ''}">
                <a class="page-link prev" href="#">Anterior</a>
              </li>
              <li class="page-item ${page >= 5 ? 'disabled' : ''}">
                <a class="page-link next" href="#">Siguiente</a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </div>
    ${Footer()}
  `);

  const getAndPrintData = async (page) => {
    document.querySelector('tbody').innerHTML = `
      <td colspan="5">
        <div class="d-flex justify-content-center">
          ${Loader}
        </div>
      </td>
    `;
    activePrintButton(true);
    // FORMATEAR BOLIVARES
    let coinCode = $coin.options[$coin.selectedIndex].value;
    let convert = false;
    let convertSymbol = '';
    if (coinCode === 'VES') {
      const dolarData = (await cryptoAPI.getBolivaresData())
      convert = dolarData.USD.dolartoday
      convertSymbol = 'Bs.z';
      coinCode = 'USD';
    }

    loadData();
  }

  const $coin = document.getElementById('coin');
  const $imprimir = document.getElementById('imprimir');
  const $pagination = document.getElementById('pagination');
  const $page = document.getElementById('page');

  $pagination.addEventListener('click', e => {
    const tg = e.target;
    if (tg.classList.contains('next') || tg.classList.contains('prev')) {
      e.preventDefault();
      activePrintButton(false);
      if (tg.classList.contains('prev')) {
        if (page > 0) {
          page = page - 1;
          getAndPrintData(page);
        }
      }
      else {
        if (page < 5) {
          page = page + 1
          getAndPrintData(page);
        }
      }
      if (page > 1) {
        $pagination.querySelector('.prev').parentElement.classList.remove('disabled');
      }
      else {
        $pagination.querySelector('.prev').parentElement.classList.add('disabled');
      }
      if (page < MAX_PAGES) {
        $pagination.querySelector('.next').parentElement.classList.remove('disabled');
      }
      else {
        $pagination.querySelector('.next').parentElement.classList.add('disabled');
      }
      $page.textContent = `Página: ${page} de ${MAX_PAGES}`;
    }
  });

  $imprimir.addEventListener('click', e => {
    e.preventDefault();
    let a = window.open();
    a.document.body.appendChild(document.querySelector('table').cloneNode(true));
    a.document.close();
    a.print();
    a.close();
  });

  const activePrintButton = active => {
    if (active) {
      $imprimir.disabled = false;
      $imprimir.classList.remove('disabled');
    }
    else {
      $imprimir.disabled = true;
      $imprimir.classList.add('disabled');
    }
  }

  const printTableBody = (data, coinCode = 'EUR', convert = false, convertSymbol = '') => {
    html = '';
    data.forEach(coin => {
      html += `
        <tr>
          <td>
            <div class="d-flex align-items-center">
              <img src="${coin.image}" width="50">
              <p class="m-0 ms-2">
                <span class="fw-bold d-block">${coin.name}</span>
                <span class="text-muted" style="font-size: 14px;">${coin.symbol}</span>
              </p>
            </div>
          </td>
          <td>
            ${cryptoAPI.convertCoin(coin.current_price, coinCode)}
          </td>
          <td>
            <span class="badge ${String(coin.price_change_percentage_24h).includes('-') ? 'bg-danger' : 'bg-success'}">
              ${coin.price_change_percentage_24h.toFixed(2) + '%'}
            </span>
          </td>
          <td>
            ${cryptoAPI.convertCoin(coin.high_24h, coinCode)}
          </td>
          <td>
            ${cryptoAPI.convertCoin(coin.low_24h, coinCode)}
          </td>
        </tr>
      `
    });
    document.querySelector('tbody').innerHTML = html;
  }

  $coin.addEventListener('change', async () => {
    activePrintButton(false);
    document.querySelector('tbody').innerHTML = `
    <td colspan="5">
      <div class="d-flex justify-content-center">
        ${Loader}
      </div>
    </td>
    `;

    coinCode = $coin.options[$coin.selectedIndex].value;
    let convert = false;
    let convertSymbol = '';

    // FORMATEAR BOLIVARES
    if (coinCode === 'VES') {
      const dolarData = (await cryptoAPI.getBolivaresData())
      convert = dolarData.USD.dolartoday
      convertSymbol = 'Bs.z';
      coinCode = 'USD';

      const $toolbar = document.getElementById('toolbar');
      const $element = document.createElement('p');
      $element.classList.add('mb-0', 'me-auto', 'badge', 'bg-warning');
      $element.id = 'price-dolar';
      $element.innerHTML = `Dolar Today: Bs.z ${convert}`;
      $toolbar.prepend($element);
    }
    else {
      const $priceDolar = document.getElementById('price-dolar');
      if ($priceDolar) $priceDolar.remove();
    }

    loadData();
  })

  const loadData = async () => {
    try {
      const data = await cryptoAPI.getTopListCryptos(coinCode, page);

      if (!data || data?.length === 0) { return; }

      activePrintButton(true);
      printTableBody(data);
    } catch (err) {
      console.log(err);
      showMessage({ message: 'Error al cargar datos de la API (Sobrecarga del límite de consultas)' });
      activePrintButton(false);
    }
  }

  if (!html) {
    loadData();
  }
  else {
    activePrintButton(true);
    document.querySelector('tbody').innerHTML = html;
  }
}

export default Dashboard;