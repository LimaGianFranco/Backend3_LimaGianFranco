import mongoose from "mongoose";
import adoptionModel from "./models/Adoption.js";

export default class Adoption {
  get = (params = {}) => adoptionModel.find(params).lean();
  getBy = (params) => adoptionModel.findOne(params).lean();
  getById = (id) => adoptionModel.findById(id).lean();
  save = (doc) => adoptionModel.create(doc);
  update = (id, doc) => adoptionModel.findByIdAndUpdate(id, { $set: doc }, { new: true }).lean();
  
  delete = async (id) => {
    if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;
    return adoptionModel.findByIdAndDelete(id).lean();
  };

  deleteAll = () => adoptionModel.deleteMany({});
}
