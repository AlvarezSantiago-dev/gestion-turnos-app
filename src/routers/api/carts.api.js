import CustomRouter from "../CustomRouter.js";
import {
  create,
  read,
  readOne,
  update,
  destroy,
} from "../../controllers/carts.controller.js";
class CartsRouter extends CustomRouter {
  init() {
    //this.read("/", ["USER", "ADMIN"], paginate);
    this.read("/", ["USER", "ADMIN"], read);
    this.create("/", ["USER", "ADMIN"], create);
    this.read("/myCart", ["USER", "ADMIN"], readOne);
    this.update("/:cid", update);
    this.destroy("/:cid", destroy);
  }
}
const cartsRouter = new CartsRouter();
export default cartsRouter.getRouter();
