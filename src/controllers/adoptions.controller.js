import mongoose from 'mongoose';
import { adoptionsService, petsService, usersService } from '../services/index.js';

const getAllAdoptions = async (req, res) => {
  const result = await adoptionsService.getAll();
  res.send({ status: 'success', payload: result });
};

const getAdoption = async (req, res) => {
  const { aid } = req.params;
  if (!mongoose.Types.ObjectId.isValid(aid)) return res.status(400).send({ status: 'error', error: 'Invalid ID format' });
  const adoption = await adoptionsService.getById(aid);
  if (!adoption) return res.status(404).send({ status: 'error', error: 'Adoption not found' });
  res.send({ status: 'success', payload: adoption });
};

const createAdoption = async (req, res) => {
  const { uid, pid } = req.params;
  const user = await usersService.getBy({ _id: uid });
  if (!user) return res.status(404).send({ status: 'error', error: 'User not found' });
  const pet = await petsService.getBy({ _id: pid });
  if (!pet) return res.status(404).send({ status: 'error', error: 'Pet not found' });
  if (pet.adopted) return res.status(400).send({ status: 'error', error: 'Pet is already adopted' });

  user.pets.push(pet._id);
  await usersService.update(user._id, { pets: user.pets });
  await petsService.update(pet._id, { adopted: true, owner: user._id });
  await adoptionsService.create({ owner: user._id, pet: pet._id });

  res.send({ status: 'success', message: 'Pet adopted' });
};

const deleteAdoption = async (req, res) => {
  const { aid } = req.params;
  if (!mongoose.Types.ObjectId.isValid(aid)) return res.status(400).json({ status: 'error', error: 'Invalid adoption ID' });
  const deleted = await adoptionsService.delete(aid);
  if (!deleted) return res.status(404).json({ status: 'error', error: 'Adoption not found' });
  res.status(200).json({ status: 'success', payload: deleted });
};

export default { getAllAdoptions, getAdoption, createAdoption, deleteAdoption };
