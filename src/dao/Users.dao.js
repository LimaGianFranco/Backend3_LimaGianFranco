import userModel from './models/User.js';

export default class Users {
  get = (params = {}) => {
    console.log('Consultando usuarios con params:', params);
    return userModel.find(params);
  };

  getBy = (params) => userModel.findOne(params);

  save = (doc) => {
    console.log('Guardando usuario:', doc.email);
    return userModel.create(doc);
  };

  update = (id, doc) => userModel.findByIdAndUpdate(id, { $set: doc });

  delete = (id) => userModel.findByIdAndDelete(id);

  saveMany = async (docs) => {
    console.log('Insertando usuarios:', docs.length);
    const result = await userModel.insertMany(docs);
    console.log('Usuarios insertados:', result.length);
    return result;
  };

  count = (filter = {}) => {
    return userModel.countDocuments(filter);
  };
}
