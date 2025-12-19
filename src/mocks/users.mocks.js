import { faker } from "@faker-js/faker";
import dbConnect from "../utils/dbConnectMongoose.js";
import usersRepository from "../repositories/users.rep.js";
async function createData() {
  try {
    await dbConnect();
    const user = {
      name: faker.person.firstName(),
      photo: faker.image.avatar(),
      email: faker.internet.email(),
      password: faker.internet.password(),
      role: 0,
      verify: false,
      verifyCode: faker.internet.port(),
      resetCode: null,
    };
    await usersRepository.createRepository(user);
    console.log("User created");
  } catch (error) {
    console.log(error);
  }
}
createData();
/*

// AGREGAR UN FOR PARA AGREGAR EN CANTIDAD
const schema = new Schema(
  {
    name: { type: String, required: true },
    photo: { type: String },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: Number, default: 0, index: true },
    verify: { type: Boolean, default: false },
    verifyCode: { type: String, required: true },
  },
  {
    timestamps: true,
  }
);
*/
