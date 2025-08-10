import { Router } from 'express';
import { generateMockUsers, generateMockPets } from '../utils/mocking.js';
import UsersDAO from '../dao/Users.dao.js';
import PetsDAO from '../dao/Pets.dao.js';

const router = Router();

const usersDAO = new UsersDAO();
const petsDAO = new PetsDAO();

router.get('/mockingpets', (req, res) => {
  const count = parseInt(req.query.count) || 50;
  const pets = generateMockPets(count);
  res.json(pets);
});

router.get('/mockingusers', async (req, res) => {
  const count = parseInt(req.query.count) || 50;
  try {
    const users = await generateMockUsers(count);
    res.json(users);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/listusers', async (req, res) => {
  try {
    const allUsers = await usersDAO.get();
    res.json(allUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/listpets', async (req, res) => {
  try {
    const allPets = await petsDAO.get();
    res.json(allPets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/generateData', async (req, res) => {
  const { users = 0, pets = 0 } = req.body;

  try {
    let savedUsers = [];
    let savedPets = [];

    if (users > 0) {
      const mockUsers = await generateMockUsers(users);
      console.log('Generando usuarios mock:', mockUsers.length);
      try {
        savedUsers = await usersDAO.saveMany(mockUsers);
        console.log(`Usuarios guardados: ${savedUsers.length}`);
      } catch (err) {
        if (err.code === 11000) {
          console.warn('Duplicados detectados al insertar usuarios, se omitieron.');
        } else {
          throw err;
        }
      }
    }

    if (pets > 0) {
      const mockPets = generateMockPets(pets);
      console.log('Generando mascotas mock:', mockPets.length);
      try {
        savedPets = await petsDAO.saveMany(mockPets);
        console.log(`Mascotas guardadas: ${savedPets.length}`);
      } catch (err) {
        if (err.code === 11000) {
          console.warn('Duplicados detectados al insertar mascotas, se omitieron.');
        } else {
          throw err;
        }
      }
    }

    const totalUsers = await usersDAO.count();
    const totalPets = await petsDAO.count();

    console.log(`Total usuarios en DB: ${totalUsers}, total mascotas en DB: ${totalPets}`);

    res.json({
      message: 'Datos generados e insertados correctamente',
      totalUsers,
      totalPets,
      savedUsersCount: savedUsers.length,
      savedPetsCount: savedPets.length
    });
  } catch (error) {
    console.error('Error al generar datos:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
