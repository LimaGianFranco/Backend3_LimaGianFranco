import { Router } from 'express';
import { petsService, usersService, adoptionsService } from '../services/index.js';
import { createHash } from '../utils/hash.js';

const router = Router();

router.get('/generateTestData', async (req, res) => {
  try {
    await petsService.deleteAll();
    await usersService.deleteAll();
    await adoptionsService.deleteAll();

    const pets = [];
    for (let i = 0; i < 5; i++) {
      const pet = await petsService.create({
        name: `Firulais${i}`,
        specie: 'Dog',
        birthDate: new Date(),
        image: '',
      });
      pets.push(pet);
    }
    const fixedPetsData = [
      { name: "Max", specie: "Dog", birthDate: new Date("2017-05-01"), image: "" },
      { name: "Luna", specie: "Cat", birthDate: new Date("2019-08-15"), image: "" }
    ];

    for (const petData of fixedPetsData) {
      const fixedPet = await petsService.create(petData);
      pets.push(fixedPet);
    }

    res.status(201).json({
      status: 'success',
      message: 'Se generaron 5 mascotas dinámicas y 2 fijas, todas adoptables',
      pets: pets.map(p => ({
        name: p.name,
        id: p._id,
        adopted: p.adopted, 
      })),
    });
  } catch (error) {
    res.status(500).json({ status: 'error', error: error.message });
  }
});

export default router;
