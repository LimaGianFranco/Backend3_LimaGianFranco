import GenericRepository from './GenericRepository.js';

export default class AdoptionRepository extends GenericRepository {
  constructor(dao) {
    super(dao);
  }

  getById = (id) => this.dao.getById(id);
}

