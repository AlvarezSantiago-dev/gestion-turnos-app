import {
  createService,
  destroyService,
  readOneService,
  readService,
  updateService,
} from "../services/carts.service.js";

class CartsController {
  create = async (req, res, next) => {
    try {
      const data = req.body;

      const one = await createService(data);
      return res.exito201(one);
    } catch (error) {
      next(error);
    }
  };
  read = async (req, res, next) => {
    try {
      const all = await readService();
      return res.exito200(all);
    } catch (error) {
      next(error);
    }
  };

  readOne = async (req, res, next) => {
    try {
      const user_id = req.user;

      const one = await readOneService(user_id);
      return res.exito200(one);
    } catch (error) {
      next(error);
    }
  };
  update = async (req, res, next) => {
    try {
      const { cid } = req.params;
      const data = req.body;
      const one = await updateService(cid, data);
      return res.exito200(one);
    } catch (error) {
      next(error);
    }
  };
  destroy = async (req, res, next) => {
    try {
      const { cid } = req.params;
      const one = await destroyService(cid);
      return res.exito200(one);
    } catch (error) {
      next(error);
    }
  };
  /*
  paginate = async (req, res, next) => {
    try {
      const filter = {};
      const options = {};
      if (req.query.limit) {
        options.limit = req.query.limit;
      }
      if (req.query.page) {
        options.page = req.query.page;
      }
      if (req.query.user_id) {
        filter.user_id = req.query.user_id;
      }
      const all = await productsManager.paginate({ filter, options });

      const info = {
        page: all.page,
        limit: all.limit,
        prevPage: all.prevPage,
        nextPage: all.nextPage,
        totalPages: all.totalPages,
      };
      return res.paginate(response, info);
    } catch (error) {
      return next(error);
    }
  };
  */
}

const cartsController = new CartsController();
const { create, read, readOne, update, destroy } = cartsController;

export { create, read, readOne, update, destroy };
