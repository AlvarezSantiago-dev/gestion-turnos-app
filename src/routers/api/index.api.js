//ENRUTADOR PRINCIPAL DE LA API

import CustomRouter from "../CustomRouter.js";

/*
import { Router } from "express";
const apiRouter = Router();
apiRouter.use("/products", productsRouter);
apiRouter.use("/users", usersRouter);
apiRouter.use("/carts", cartsRouter);
apiRouter.use("/tickets", ticketsRouter);
apiRouter.use("/sessions", sessionsRouter);

export default apiRouter;
*/
import usersRouter from "./users.api.js";
import cartsRouter from "./carts.api.js";
import ticketsRouter from "./tickets.api.js";
import sessionsRouter from "./sessions.api.js";
import productsRouter from "./products.api.js";

class ApiRouter extends CustomRouter {
  init() {
    this.use("/products", productsRouter);
    this.use("/users", usersRouter);
    this.use("/carts", cartsRouter);
    this.use("/tickers", ticketsRouter);
    this.use("/sessions", sessionsRouter);
  }
}
const apiRouter = new ApiRouter();

export default apiRouter.getRouter();
