import Adoption from "../dao/adoption.dao.js";

const adoptionsService = {
  getAll: async () => new Adoption().get(),
  getBy: async (params) => new Adoption().getBy(params),
  getById: async (id) => new Adoption().getById(id),
  create: async (doc) => new Adoption().save(doc),
  update: async (id, doc) => new Adoption().update(id, doc),
  delete: async (id) => new Adoption().delete(id),
  deleteAll: async () => new Adoption().deleteAll(),
};

export default adoptionsService;
