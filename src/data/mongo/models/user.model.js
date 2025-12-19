import { Schema, model } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const collection = "users";
const schema = new Schema(
  {
    name: { type: String, required: true },
    photo: { type: String },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: Number, default: 0, index: true },
    verify: { type: Boolean, default: false },
    verifyCode: { type: String, required: true },
    resetCode: { type: String, default: null },
  },
  {
    timestamps: true,
  }
);
schema.plugin(mongoosePaginate);
const User = model(collection, schema);
export default User;

/*
user_id: crypto.randomBytes(12).toString("hex"),
photo: data.photo || "url de la foto default",
email: data.email,
password: data.password,
role: data.role || "user",

*/
