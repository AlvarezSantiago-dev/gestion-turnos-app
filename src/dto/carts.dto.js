import argsUtil from "../utils/args.util.js";
import crypto from "crypto";
const persistence = argsUtil.persistence;

class CartsDTO {
  constructor(data) {
    persistence !== "mongo" &&
      (this.user_id = crypto.randomBytes(12).toString("hex"));
    persistence !== "mongo" &&
      (this.product_id = crypto.randomBytes(12).toString("hex"));
    this.state = data.state || "reserved";
    this.quantity = data.quantity || 1;
  }
}

export default CartsDTO;
/*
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
*/
