import Navbar from './Navbar.js';
import Footer from './Footer.js';
import Loader from './Loader.js';
import { getSingleCrypto, convertCoin, getBolivaresData } from '../helpers/cryptoApi.js';

const AboutPage = async () => {
  app.style.alignItems = 'center';
  view(`
    ${ Navbar() }
    <div class="container py-5">
      <div class="row justify-content-center align-items-center">
        <div class="col-md-5 text-center">
          <img src="/assets/images/2.svg" class="img-fluid">
        </div>
        <div class="col-md-5">
          <div class="bg-dark py-4 px-5 mb-3 shadow">
            <h3 class="text-uppercase mb-3 fs-5">Cotizador de Cryptomonedas</h3>
            <form novalidate id="form">
              <div class="mb-3">
                <label class="form-label text-uppercase" for="coin">Moneda</label>
                <select class="form-select text-uppercase" id="coin" required>
                  <option selected value="" disabled>Selecciones su moneda</option>
                  <option value="EUR">Euros</option>
                  <option value="USD">Dolares</option>
                  <option value="MXN">Pesos Méxicanos</option>
                  <option value="VES">Bolivares</option>
                  <option value="GBP">Libra Esterlina</option>
                  <option value="COP">Peso Colombiano</option>
                </select>
                <div class="invalid-feedback">
                  Seleccione su moneda
                </div>
              </div>
              <div class="mb-3">
                <label class="form-label text-uppercase" for="crypto">Crypto</label>
                <select class="form-select text-uppercase" id="crypto" required>
                  <option selected value="" disabled>Selecciones una crypto</option>
                  <option value="BTC">Bitcoin</option>
                  <option value="ETH">Ethereum</option>
                  <option value="USDT">Theter</option>
                  <option value="BNB">BNB</option>
                  <option value="BUSD">Binance USD</option>
                  <option value="DOGE">Dogecoin</option>
                </select>
                <div class="invalid-feedback">
                  Seleccione una crypto
                </div>
              </div>
              <input type="submit" value="Hacer Cotización" class="btn btn-success" id="submit">
            </form>
            <div class="mt-3 d-flex justify-content-center d-none" id="loader">
              ${ Loader }
            </div>
            <div id="out"></div>
          </div>
        </div>
      </div>
    </div>
    ${ Footer() }
  `);

  const $form = document.getElementById('form');
  const $coin = document.getElementById('coin');
  const $crypto = document.getElementById('crypto');
  const $submit = document.getElementById('submit');
  const $loader = document.getElementById('loader');
  const $out = document.getElementById('out');

  $form.addEventListener('submit', async e => {
    $out.innerHTML = '';
    e.preventDefault();
    if (!form.checkValidity()) {
			e.stopPropagation();
		}
    else
    {
      $submit.classList.add('disabled');
      $loader.classList.remove('d-none');
      let cryptoCode = $crypto.options[$crypto.selectedIndex].value;
      let coinCode = $coin.options[$coin.selectedIndex].value;
      let convert = false;
      let convertSymbol = '';
      let dolarData = false;
      try {
        // FORMATEAR BOLIVARES
        if(coinCode === 'VES')
        {
          dolarData = (await getBolivaresData())
          convert = dolarData.USD.dolartoday
          convertSymbol = 'Bs.z';
          coinCode = 'USD';
        }
        else
        {
          const $priceDolar = document.getElementById('price-dolar');
          if($priceDolar) $priceDolar.remove();
        }
        const data = await getSingleCrypto(cryptoCode, coinCode);

        if (!data || data.message || !data.price) {
          $out.innerHTML = `<div class="alert alert-danger mt-3" role="alert">No se encontró cotización para el par ${cryptoCode}-${coinCode}.</div>`;
          return;
        }

        const formatPrice = value => {
          const amount = Number(value);
          if (!convert) {
            return convertCoin(amount, coinCode);
          }
          return `${convertSymbol} ${new Intl.NumberFormat('es-ES', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          }).format(amount * convert)}`;
        };

        const html = `
        ${ dolarData ? `<span class="badge bg-warning mt-3" id="price-dolar">Dolar Today: Bs.z ${ convert }</span>` : '' }
        <ul class="list-group mt-3">
          <li class="list-group-item"><strong>Precio Actual:</strong> ${formatPrice(data.price)}</li>
          <li class="list-group-item"><strong>Mejor oferta de compra (Bid):</strong> ${formatPrice(data.bid)}</li>
          <li class="list-group-item"><strong>Mejor oferta de venta (Ask):</strong> ${formatPrice(data.ask)}</li>
          <li class="list-group-item"><strong>Volumen 24h:</strong> ${Number(data.volume).toLocaleString('es-ES', { maximumFractionDigits: 4 })} ${cryptoCode}</li>
          <li class="list-group-item"><strong>Última operación:</strong> ${new Date(data.time).toLocaleString('es-ES')}</li>
        </ul>`;
        $out.innerHTML = html;
      } catch (err) {
        console.error(err);
        $out.innerHTML = `<div class="alert alert-danger mt-3" role="alert">Error al consultar la API.</div>`;
      } finally {
        $submit.classList.remove('disabled');
        $loader.classList.add('d-none');
      }
    }
    form.classList.add('was-validated')
  });
}

export default AboutPage;