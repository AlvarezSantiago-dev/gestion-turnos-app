import {
  createService,
  destroyService,
  readService,
  updateService,
  readOneService,
  paginateService,
} from "../services/users.service.js";

class UsersController {
  read = async (req, res, next) => {
    try {
      const all = await readService();
      return res.json({ response: all, succes: true });
    } catch (error) {
      return next(error);
    }
  };
  readOne = async (req, res, next) => {
    try {
      const { _id } = req.params;
      const one = await readOneService(_id);
      return res.exito200(one);
    } catch (error) {
      return next(error);
    }
  };
  create = async (req, res, next) => {
    try {
      const data = req.body; //parte de la logica
      const one = await createService(data);
      return res.exito201(one); //parte de la logica
    } catch (error) {
      return next(error);
    }
  };
  update = async (req, res, next) => {
    try {
      const { uid } = req.params;
      const data = req.body;
      const one = await updateService(uid, data);
      return res.exito200(one);
    } catch (error) {
      return next(error);
    }
  };
  destroy = async (req, res, next) => {
    try {
      const { uid } = req.params;
      const one = await destroyService(uid);
      return res.exito200(one);
    } catch (error) {
      return next(error);
    }
  };
  paginate = async (req, res, next) => {
    try {
      const options = {};
      if (req.query.limit) options.limit = req.query.limit;
      if (req.query.page) options.page = req.query.page;

      const all = await paginateService({ options });

      const info = {
        page: all.page,
        limit: all.limit,
        prevPage: all.prevPage,
        nextPage: all.nextPage,
        totalPages: all.totalPages,
      };

      return res.paginate(all.docs, info);
    } catch (error) {
      return next(error);
    }
  };
}
const usersController = new UsersController();
const { create, read, readOne, update, destroy, paginate } = usersController;

export { create, read, readOne, update, destroy, paginate };
