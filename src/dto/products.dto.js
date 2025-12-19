import argsUtil from "../utils/args.util.js";
import crypto from "crypto";
const persistence = argsUtil.persistence;
class ProductsDTO {
  constructor(data) {
    persistence !== "mongo" &&
      (this._id = crypto.randomBytes(12).toString("hex"));
    this.title = data.title;
    this.photo = data.photo;
    this.category = data.category || "to do";
    this.price = data.price || 1;
    this.stock = data.stock || 1;
    this.quantity = data.quantity || 1;
    persistence !== "mongo" && (this.createdAt = new Date());
    persistence !== "mongo" && (this.updatedAt = new Date());
  }
}

export default ProductsDTO;

/*
 title: { type: String, required: true, index: true },
    photo: { type: String },
    category: {
      type: String,
      default: "to do",
      enum: ["to do", "done"],
      index: true,
    }, //enum sirve para limitar las posibilidades
    price: { type: Number, required: true },
    stock: { type: Number },
    quantity: { type: Number, default: 1 },
  },
  { timestamps: true }
*/
