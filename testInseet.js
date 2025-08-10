import mongoose from 'mongoose';
import petModel from './src/dao/models/Pet.js';  

const MONGO_URI = 'mongodb://127.0.0.1:27017/backend3';

async function run() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('MongoDB conectado');

    const newPet = {
      name: 'TestPet',
      specie: 'dog',
      birthDate: new Date(),
      adopted: false,
      owner: null,
      image: '/img/1671549990926-coderDog.jpg'
    };

    const savedPet = await petModel.create(newPet);
    console.log('Mascota guardada:', savedPet);

    await mongoose.disconnect();
  } catch (error) {
    console.error('Error insertando mascota:', error);
  }
}

run();
