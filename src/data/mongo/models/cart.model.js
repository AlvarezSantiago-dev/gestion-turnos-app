import { Schema, model, Types } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";
const collection = "carts";
const schema = new Schema(
  {
    user_id: {
      type: Types.ObjectId,
      index: true,
      required: true,
      ref: "users",
    },
    product_id: { type: Types.ObjectId, ref: "products", required: true },
    state: {
      type: String,
      enum: ["reserved", "paid", "delivered"],
      default: "reserved",
    },
    quantity: { type: Number, default: 1, required: true },
  },
  {
    timestamps: true,
  }
);
schema.plugin(mongoosePaginate);

schema.pre("find", function () {
  this.populate("user_id", "email role -_id");
});
schema.pre("findOne", function () {
  this.populate("user_id", "email role -_id");
});
schema.pre("find", function () {
  this.populate("product_id", "name quantity title");
});
schema.pre("findOne", function () {
  this.populate("product_id", "name quantity title");
});

const Cart = model(collection, schema);

export default Cart;
