import fs from "fs";
import crypto from "crypto";

class CartsManagerFs {
  constructor() {
    this.path = "./src/data/fs/files/carts.json";
    this.init();
  }

  init() {
    const exists = fs.existsSync(this.path);
    if (!exists) {
      const stringData = JSON.stringify([], null, 2);
      fs.writeFileSync(this.path, stringData);
      console.log("Archivo de carts creado");
    }
  }

  async create(data) {
    try {
      const cart = {
        cart_id: crypto.randomBytes(12).toString("hex"),
        user_id: data.user_id || null,
        products: data.products || [], // [{product_id, quantity}]
      };

      let all = await fs.promises.readFile(this.path, "utf-8");
      all = JSON.parse(all);
      all.push(cart);
      await fs.promises.writeFile(this.path, JSON.stringify(all, null, 2));
      return cart;
    } catch (error) {
      throw error;
    }
  }

  async read() {
    try {
      let all = await fs.promises.readFile(this.path, "utf-8");
      return JSON.parse(all);
    } catch (error) {
      throw error;
    }
  }

  async readOne(id) {
    try {
      let all = await this.read();
      const one = all.find((c) => c.cart_id === id);
      if (!one) throw new Error("Not found");
      return one;
    } catch (error) {
      throw error;
    }
  }

  async update(id, data) {
    try {
      let all = await this.read();
      const index = all.findIndex((c) => c.cart_id === id);
      if (index === -1) throw new Error("Not found");

      all[index] = { ...all[index], ...data };
      await fs.promises.writeFile(this.path, JSON.stringify(all, null, 2));
      return all[index];
    } catch (error) {
      throw error;
    }
  }

  async destroy(id) {
    try {
      let all = await this.read();
      const index = all.findIndex((c) => c.cart_id === id);
      if (index === -1) throw new Error("Not found");

      const deleted = all.splice(index, 1);
      await fs.promises.writeFile(this.path, JSON.stringify(all, null, 2));
      return deleted[0];
    } catch (error) {
      throw error;
    }
  }

  async readByUserId(userId) {
    try {
      let all = await this.read();
      return all.filter((c) => c.user_id === userId);
    } catch (error) {
      throw error;
    }
  }

  async paginate({ filter = {}, options = {} }) {
    try {
      let all = await this.read();
      if (filter.user_id) {
        all = all.filter((c) => c.user_id === filter.user_id);
      }
      const page = options.page || 1;
      const limit = options.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;

      return {
        docs: all.slice(start, end),
        totalDocs: all.length,
        limit,
        page,
        totalPages: Math.ceil(all.length / limit),
      };
    } catch (error) {
      throw error;
    }
  }

  async aggregate(pipeline) {
    // Simulación, devolvemos todos
    return this.read();
  }
}

const cartsManager = new CartsManagerFs();
export default cartsManager;
