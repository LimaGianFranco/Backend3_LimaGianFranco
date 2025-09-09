import petModel from './models/Pet.js';

export default class Pets {
  get = (params = {}) => petModel.find(params).lean();
  getBy = (params) => petModel.findOne(params).lean();
  getById = (id) => petModel.findById(id).lean();

  save = (doc) => {
    const pet = { adopted: false, owner: null, ...doc };
    return petModel.create(pet);
  };

  update = (id, doc) => petModel.findByIdAndUpdate(id, { $set: doc }, { new: true }).lean();
  delete = (id) => petModel.findByIdAndDelete(id).lean();

  saveMany = async (docs) => {
    const pets = docs.map(d => ({ adopted: false, owner: null, ...d }));
    return petModel.insertMany(pets);
  };

  count = (filter = {}) => petModel.countDocuments(filter);
  deleteAll = () => petModel.deleteMany({});
}
