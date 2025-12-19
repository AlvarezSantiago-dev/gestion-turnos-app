import crypto from "crypto";

class CartsManagerMemory {
  constructor() {
    this.carts = [];
  }

  async create(data) {
    const cart = {
      cart_id: crypto.randomBytes(12).toString("hex"),
      user_id: data.user_id || null,
      products: data.products || [],
    };
    this.carts.push(cart);
    return cart;
  }

  async read() {
    return this.carts;
  }

  async readOne(id) {
    const one = this.carts.find((c) => c.cart_id === id);
    if (!one) throw new Error("Not found");
    return one;
  }

  async update(id, data) {
    const index = this.carts.findIndex((c) => c.cart_id === id);
    if (index === -1) throw new Error("Not found");

    this.carts[index] = { ...this.carts[index], ...data };
    return this.carts[index];
  }

  async destroy(id) {
    const index = this.carts.findIndex((c) => c.cart_id === id);
    if (index === -1) throw new Error("Not found");

    const deleted = this.carts.splice(index, 1);
    return deleted[0];
  }

  async readByUserId(userId) {
    return this.carts.filter((c) => c.user_id === userId);
  }

  async paginate({ filter = {}, options = {} }) {
    let all = this.carts;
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
  }

  async aggregate(pipeline) {
    // Simulación
    return this.carts;
  }
}

const cartsManager = new CartsManagerMemory();
export default cartsManager;
