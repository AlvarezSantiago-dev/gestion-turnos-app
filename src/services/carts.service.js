import Service from "./service.js";
import dao from "../data/dao.factory.js";
const { carts } = dao;
const cartsService = new Service(carts);

export const {
  createService,
  readService,
  readOneService,
  paginateService,
  updateService,
  destroyService,
} = cartsService;
