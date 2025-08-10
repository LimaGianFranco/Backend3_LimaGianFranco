import { Router } from 'express';
import PetsDAO from '../dao/Pets.dao.js';

const router = Router();
const petsDAO = new PetsDAO();

router.get('/', async (req, res) => {
  try {
    const pets = await petsDAO.get();
    res.json({ status: 'success', payload: pets });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
