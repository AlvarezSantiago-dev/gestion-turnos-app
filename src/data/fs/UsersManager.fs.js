import fs from "fs";
import crypto from "crypto";

class UsersManagerFs {
  constructor() {
    this.path = "./src/data/fs/files/users.json";
    this.init();
  }

  init() {
    const exists = fs.existsSync(this.path);
    if (!exists) {
      const stringData = JSON.stringify([], null, 2);
      fs.writeFileSync(this.path, stringData);
      console.log("Archivo de usuarios creado");
    }
  }

  async create(data) {
    try {
      if (!data.email || !data.password) {
        throw new Error("Debe ingresar email y password");
      }

      let all = await fs.promises.readFile(this.path, "utf-8");
      all = JSON.parse(all);
      all.push(data);
      await fs.promises.writeFile(this.path, JSON.stringify(all, null, 2));
      return data;
    } catch (error) {
      throw error;
    }
  }

  async read(role) {
    try {
      let all = await fs.promises.readFile(this.path, "utf-8");
      all = JSON.parse(all);
      if (role) {
        all = all.filter((u) => u.role === role);
      }
      return all;
    } catch (error) {
      throw error;
    }
  }

  async readOne(_id) {
    try {
      let all = await this.read();
      const one = all.find((u) => u._id === _id);
      if (!one) throw new Error("Not found");
      return one;
    } catch (error) {
      throw error;
    }
  }

  async update(id, data) {
    try {
      let all = await fs.promises.readFile(this.path, "utf-8");
      all = JSON.parse(all);
      let one = all.find((element) => element._id === id);
      if (one) {
        for (let prop in data) {
          one[prop] = data[prop];
        }
        all = JSON.stringify(all, null, 2);
        await fs.promises.writeFile(this.path, all);
        return one;
      } else {
        const error = new Error("Not Found!");
        error.statusCode = 404;
        throw error;
      }
    } catch (error) {
      throw error;
    }
  }
  async destroy(id) {
    try {
      let array = await fs.promises.readFile(this.path, "utf-8");
      array = JSON.parse(array);
      let one = await array.find((element) => element._id === id);
      if (!one) {
        const error = new Error("Not found!");
        error.statusCode = 404;
        throw error;
      } else {
        let filtered = await array.filter((element) => element._id !== id);
        filtered = JSON.stringify(filtered, null, 2);
        await fs.promises.writeFile(this.path, filtered);
        console.log(one, "Eliminamos este");
        return filtered;
      }
    } catch (error) {
      throw error;
    }
  }

  async readByEmail(email) {
    try {
      let all = await this.read();
      return all.find((u) => u.email === email) || null;
    } catch (error) {
      throw error;
    }
  }

  async readByUserId(userId) {
    try {
      let all = await this.read();
      return all.filter((u) => u.user_id === userId);
    } catch (error) {
      throw error;
    }
  }

  // ✅ Corregido
  async paginate({ options = {} }) {
    try {
      let all = await this.read();

      const page = Number(options.page) || 1;
      const limit = Number(options.limit) || 10;

      const totalDocs = all.length;
      const totalPages = Math.ceil(totalDocs / limit);

      const start = (page - 1) * limit;
      const end = start + limit;

      return {
        docs: all.slice(start, end),
        totalDocs,
        limit,
        page,
        totalPages,
        prevPage: page > 1 ? page - 1 : null,
        nextPage: page < totalPages ? page + 1 : null,
      };
    } catch (error) {
      throw error;
    }
  }

  async aggregate(pipeline) {
    // Simulación simple
    return this.read();
  }
}

const usersManager = new UsersManagerFs();
export default usersManager;
