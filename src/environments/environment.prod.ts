import { Environment } from "./environment.type";

export const environment: Environment = {
  production: true,

  confirmOnCloseAndReload: true,

  //API_URL: 'https://genesis.seasoncloud.com.br/genesis-core/',
  //CEP_URL: 'https://genesis.seasoncloud.com.br/genesis-core/viacep/?cep='
  //http://191.252.2.65:8080/genesis-core/swagger-ui/index.html#/
  // API_URL: 'https://evipmarketplace.com.br/genesis-core/',
  API_URL: 'https://erpgenesisweb.com.br:8443/cob-core/',
  // API_URL: 'http://177.157.83.207:4151/genesis-core/',

  //API_URL: 'https://genesis.seasoncloud.com.br/genesis-core/',
  CEP_URL: 'https://www.erpgenesisweb.com.br/genesis-core/viacep/?cep=',
  // CEP_URL: 'http://177.157.83.207:4151/genesis-core/viacep/?cep='

  //CEP_URL: 'https://genesis.seasoncloud.com.br/genesis-core/viacep/?cep='
};
