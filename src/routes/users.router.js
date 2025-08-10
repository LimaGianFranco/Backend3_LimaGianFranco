import { Router } from 'express';
import UsersDAO from '../dao/Users.dao.js';

const router = Router();
const usersDAO = new UsersDAO();

router.get('/', async (req, res) => {
  try {
    const users = await usersDAO.get();
    res.json({ status: 'success', payload: users });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
