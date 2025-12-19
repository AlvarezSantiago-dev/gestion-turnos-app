import cartsManager from "../../data/mongo/CartsManager.mongo.js";
import passportCb from "../../middleware/passportCb.mid.js";
import CustomRouter from "../CustomRouter.js";

class CartsRouterView extends CustomRouter {
  init() {
    this.read(
      "/myCart",
      ["USER", "ADMIN"],
      //passportCb("jwt"),
      async (req, res, next) => {
        try {
          const { user_id } = req.user;
          const cart = await cartsManager.readByUserId(user_id);
          return res.render("cart", { cart });
        } catch (error) {
          next(error);
        }
      }
    );
  }
}
const cartsViewRouter = new CartsRouterView();
export default cartsViewRouter.getRouter();
