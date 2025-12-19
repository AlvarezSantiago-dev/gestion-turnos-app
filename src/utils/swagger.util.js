import __dirname from "../../utils.js";

const options = {
  definition: {
    openapi: "3.1.0",
    info: {
      title: "Tienda",
      description: "Documentacion de Tienda Api",
    },
  },
  apis: [__dirname + "/src/docs/*.yaml"],
};

export default options;
