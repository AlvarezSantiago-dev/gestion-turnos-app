class Service {
  constructor(repository) {
    this.repository = repository;
  }
  createService = async (data) => {
    try {
      const one = await this.repository.createRepository(data);
      return one;
    } catch (error) {
      throw error; // se lo envio al next del controllador
    }
  };

  readService = async () => {
    try {
      const all = await this.repository.readRepository();
      return all;
    } catch (error) {
      throw error;
    }
  };
  readOneService = async (_id) => {
    try {
      const one = await this.repository.readOneRepository(_id);
      return one;
    } catch (error) {
      throw error;
    }
  };
  updateService = async (uid, data) => {
    try {
      const one = await this.repository.updateRepository(uid, data);
      return one;
    } catch (error) {
      throw error;
    }
  };
  destroyService = async (id) => {
    try {
      const one = await this.repository.destroyRepository(id);
      return one;
    } catch (error) {
      throw error;
    }
  };
  paginateService = async ({ options }) => {
    try {
      const all = await this.repository.paginateRepository({ options });
      return all;
    } catch (error) {
      throw error;
    }
  };
}

export default Service;
