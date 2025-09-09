import Users from "../dao/Users.dao.js";

const usersService = {
  getAll: async () => new Users().get(),
  getBy: async (params) => new Users().getBy(params),
  getById: async (id) => new Users().getById(id),
  create: async (doc) => new Users().save(doc),
  update: async (id, doc) => new Users().update(id, doc),
  delete: async (id) => new Users().delete(id),
  deleteAll: async () => new Users().deleteAll(),
};

export default usersService;
