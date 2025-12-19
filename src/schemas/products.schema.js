import joi from "joi-oid";

const productsSchema = joi.object({
  title: joi.string().min(3).max(15).required().messages({
    "any.required": "El nombre es requerido",
    "string.base": "El nombre debe ser un tipo de texto",
    "string.empty": "El nombre no puede estar vacio",
    "string.min": "El nombre debe tener minimo 3 caracteres",
    "string.max": "El nombre tiene que tener un maximo de 15 caracteres",
  }),
  photo: joi.string().uri().messages({
    "string.empty": "La contrasena no puede estar vacio",

    "string.base": "La foto debe ser un tipo de texto",
  }),
  price: joi.boolean().required(),
  stock: joi.boolean().required(),
  quantity: joi.boolean(),
});

export default productsSchema;
