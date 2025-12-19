import argsUtil from "../utils/args.util.js";
import crypto from "crypto";
import { createHash } from "../utils/hash.util.js";
const persistence = argsUtil.persistence;
class UsersDTO {
  constructor(data) {
    persistence !== "mongo" &&
      (this._id = crypto.randomBytes(12).toString("hex"));
    this.email = data.email;
    this.name = data.name;
    this.photo = data.photo;
    this.password = createHash(data.password);
    this.role = data.role || 0;
    this.verify = false;
    this.verifyCode = crypto.randomBytes(5).toString("hex");
    this.resetCode = null;
    //el codigo y el boleano se crean en el dto
    persistence !== "mongo" && (this.createdAt = new Date());
    persistence !== "mongo" && (this.updatedAt = new Date());
  }
}

export default UsersDTO;
