import petModel from './models/Pet.js';

export default class Pets {
  get = (params = {}) => {
    console.log('Consultando mascotas con params:', params);
    return petModel.find(params);
  };

  getBy = (params) => petModel.findOne(params);

  save = (doc) => {
    console.log('Guardando mascota:', doc.name);
    return petModel.create(doc);
  };

  update = (id, doc) => petModel.findByIdAndUpdate(id, { $set: doc });

  delete = (id) => petModel.findByIdAndDelete(id);

  saveMany = async (docs) => {
    console.log('Insertando mascotas:', docs.length);
    const result = await petModel.insertMany(docs);
    console.log('Mascotas insertadas:', result.length);
    return result;
  };

  count = (filter = {}) => {
    return petModel.countDocuments(filter);
  };
}
