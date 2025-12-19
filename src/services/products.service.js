import Service from "./service.js";

import productsRepository from "../repositories/products.rep.js";

const productsService = new Service(productsRepository);
const {
  createService,
  readService,
  readOneService,
  updateService,
  destroyService,
  paginateService,
} = productsService;

export {
  createService,
  readOneService,
  updateService,
  destroyService,
  paginateService,
  readService,
};
