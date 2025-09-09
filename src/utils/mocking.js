import { Router } from 'express';
import { usersService, petsService, adoptionsService } from '../services/index.js';
import { createHash } from '../utils/hash.js';

const router = Router();

router.get('/generateTestData', async (req, res) => {
  try {
    await petsService.deleteAll();
    await usersService.deleteAll();
    await adoptionsService.deleteAll();

    const users = [];
    const pets = [];
    const adoptions = [];

    for (let i = 0; i < 5; i++) {
      const newUser = await usersService.create({
        first_name: `TestFirst${i}`,
        last_name: `TestLast${i}`,
        email: `testuser_${Date.now()}_${i}@example.com`,
        password: createHash('coder123'),
        role: 'user',
        pets: [],
      });
      users.push(newUser);
      const isAdopted = i < 2; 

      const newPet = await petsService.create({
        name: `Firulais${i}`,
        specie: 'Dog',
        birthDate: new Date(),
        adopted: isAdopted,
        owner: isAdopted ? newUser._id : null, 
      });
      pets.push(newPet);

      if (isAdopted) {
        newUser.pets.push(newPet._id);
        await usersService.update(newUser._id, { pets: newUser.pets });

        const adoption = await adoptionsService.create({
          owner: newUser._id,
          pet: newPet._id,
        });
        adoptions.push(adoption);
      }
    }

    res.status(201).json({
      status: 'success',
      message: 'Se generaron 5 usuarios y 5 mascotas, las adoptadas se guardaron con sus adopciones',
      users: users.map(u => ({ email: u.email, id: u._id })),
      pets: pets.map(p => ({ name: p.name, id: p._id, adopted: p.adopted })),
      adoptions: adoptions.map(a => ({ id: a._id, owner: a.owner, pet: a.pet })),
    });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

export default router;
