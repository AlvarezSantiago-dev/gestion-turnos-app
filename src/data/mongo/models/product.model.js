import { Schema, model } from "mongoose"; //importar metodo Schema para la forma del dato
//importar metodo model para generar un modelo.
import mongoosePaginate from "mongoose-paginate-v2";

const collection = "products"; //paso 1crear la colecction.
const schema = new Schema(
  {
    title: { type: String, required: true, index: true },
    category: {
      type: String,
      default: "to do",
      enum: ["to do", "done"],
      index: true,
    }, //enum sirve para limitar las posibilidades
    photo: { type: String },
    price: { type: Number, required: true },
    stock: { type: Number },
    quantity: { type: Number, default: 1 },
  },
  { timestamps: true }
); //recibe 2 objetos segundo objeto es timestamps en true. sello de tiempo 2 propiedades automaticas.
// Fecha de creacion y fecha de ultima modificacion

schema.plugin(mongoosePaginate);
const Product = model(collection, schema); //pasanmdole donde se guardarian y pasandole la forma .

export default Product; //generarle el manager.

/*
product_id: crypto.randomBytes(12).toString("hex"),
          title: data.title,
          photo: data.photo || "url-fotodefault",
          category: data.category || "to do",
          price: data.price,
          stock: data.stock || 1,
*/
