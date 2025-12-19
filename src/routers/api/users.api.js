//ENRUTADOR PRINCIPAL DEL RECURSO USERS

//import usersManager from "../../data/fs/UsersManager.fs.js";
import CustomRouter from "../CustomRouter.js";
import {
  create,
  read,
  readOne,
  update,
  paginate,
  destroy,
} from "../../controllers/users.controller.js";

class UsersRouter extends CustomRouter {
  init() {
    this.read("/paginate", ["PUBLIC"], paginate);
    this.read("/", ["PUBLIC"], read);
    this.read("/:_id", ["PUBLIC"], readOne);
    this.create("/", ["PUBLIC"], create);
    this.update("/:uid", ["USER", "ADMIN"], update);
    this.destroy("/:uid", ["USER", "ADMIN"], destroy);
  }
}
const usersRouter = new UsersRouter();
export default usersRouter.getRouter();
