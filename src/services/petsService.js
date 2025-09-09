import Pets from "../dao/Pets.dao.js";

const petsService = {
  getAll: async () => new Pets().get(),
  getBy: async (params) => new Pets().getBy(params),
  getById: async (id) => new Pets().getById(id),
  create: async (doc) => new Pets().save(doc),
  update: async (id, doc) => new Pets().update(id, doc),
  delete: async (id) => new Pets().delete(id),
  deleteAll: async () => new Pets().deleteAll(),
};

export default petsService;
