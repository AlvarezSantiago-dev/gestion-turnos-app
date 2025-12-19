import joi from "joi-oid";

const usersSchema = joi.object({
  name: joi.string().min(3).max(15).required().messages({
    "any.required": "El nombre es requerido",
    "string.base": "El nombre debe ser un tipo de texto",
    "string.empty": "El nombre no puede estar vacio",
    "string.min": "El nombre debe tener minimo 3 caracteres",
    "string.max": "El nombre tiene que tener un maximo de 15 caracteres",
  }),

  photo: joi.string().uri().messages({
    "string.empty": "La foto no puede estar vacía",
    "string.base": "La foto debe ser un tipo de texto",
    "string.uri": "La foto debe ser una URL válida",
  }),

  email: joi
    .string()
    .email({ minDomainSegments: 2, tlds: { allow: ["com", "net"] } })
    .min(3)
    .max(50)
    .required()
    .messages({
      "string.email": "El email debe ser valido",
      "any.required": "El email es requerido",
      "string.base": "El email debe ser un tipo de texto",
      "string.empty": "El email no puede estar vacio",
      "string.min": "El email debe tener minimo 3 caracteres",
      "string.max": "El email tiene que tener un maximo de 50 caracteres",
    }),

  password: joi.string().min(6).max(25).required().messages({
    "any.required": "La contraseña es requerida",
    "string.empty": "La contraseña no puede estar vacía",
    "string.base": "La contraseña debe ser un tipo de texto",
    "string.min": "La contraseña debe tener mínimo 6 caracteres",
    "string.max": "La contraseña tiene que tener un máximo de 25 caracteres",
  }),

  role: joi.number(),
  verify: joi.boolean(),
  verifyCode: joi.string(),
  resetCode: joi.string().allow(null, ""), // ← versión robusta
});

export default usersSchema;
