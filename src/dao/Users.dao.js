import userModel from './models/User.js';

export default class Users {
  get = (params = {}) => {
    console.log('Consultando usuarios con params:', params);
    return userModel.find(params);
  };

  getBy = (params) => userModel.findOne(params);

  save = (doc) => {
    if (!doc.email || !doc.password || !doc.first_name || !doc.last_name) {
      throw new Error('Faltan campos obligatorios: email, password, first_name, last_name');
    }
    console.log('Guardando usuario:', doc.email);
    return userModel.create(doc);
  };

  update = (id, doc) => {
    console.log(`Actualizando usuario ${id}`);
    return userModel.findByIdAndUpdate(id, { $set: doc }, { new: true });
  };

  delete = (id) => {
    console.log(`Eliminando usuario ${id}`);
    return userModel.findByIdAndDelete(id);
  };

  saveMany = async (docs) => {
    console.log('Insertando usuarios:', docs.length);
    const result = await userModel.insertMany(docs);
    console.log('Usuarios insertados:', result.length);
    return result;
  };

  count = (filter = {}) => userModel.countDocuments(filter);

  deleteAll = () => {
    console.log('Eliminando todos los usuarios');
    return userModel.deleteMany({});
  };
}
