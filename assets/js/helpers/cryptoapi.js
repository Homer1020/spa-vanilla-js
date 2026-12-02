export const getTopListCryptos = async (coinCode = 'EUR', page = 1) => {
  const res = await fetch(
    `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${coinCode.toLowerCase()}&order=market_cap_desc&per_page=10&page=${page}`
  );
  const data = await res.json();

  return data;
}

export const getSingleCrypto = async (crypto = 'BTC', coin = 'USD') => {
  const apiURL = `https://api.exchange.coinbase.com/products/${crypto}-${coin}/ticker`;
  const data = await (await fetch(apiURL)).json();
  return data;
}

export const getBolivaresData = async () => {
  const apiURL = 'https://s3.amazonaws.com/dolartoday/data.json';
  const data = await (await fetch(apiURL)).json();
  return data;
}

export const convertCoin = (coin, coinCode, convertSymbol) => {
  return new Intl.NumberFormat('es-ES', {
    style: 'currency',
    currency: coinCode
  }).format(coin);
}