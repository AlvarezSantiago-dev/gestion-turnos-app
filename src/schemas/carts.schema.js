import joi from "joi-oid";

const cartsSchema = joi.object({
  user_id: joi.objectId(),
  product_id: joi.objectId(),
  state: joi.string(),
  quantity: joi.boolean(),
});

export default cartsSchema;
