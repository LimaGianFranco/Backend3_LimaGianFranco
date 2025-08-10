import bcrypt from 'bcrypt';
import mongoose from 'mongoose';

function getRandomRole() {
  return Math.random() < 0.5 ? 'user' : 'admin';
}

async function generateMockUsers(count = 50) {
  const users = [];
  const passwordHash = await bcrypt.hash('coder123', 10);
  const timestamp = Date.now();

  for (let i = 0; i < count; i++) {
    users.push({
      _id: new mongoose.Types.ObjectId(),
      first_name: `UserFirst${i}`,
      last_name: `UserLast${i}`,
      email: `user${timestamp}_${i}@mock.com`,
      password: passwordHash,
      role: getRandomRole(),
      pets: [],
      createdAt: new Date(),
      updatedAt: new Date()
    });
  }
  return users;
}

function generateMockPets(count = 50) {
  const species = ['dog', 'cat', 'parrot', 'hamster'];
  const names = ['Max', 'Bella', 'Charlie', 'Luna', 'Rocky', 'Lucy'];
  const images = [
    '/img/1671549990926-coderDog.jpg'
  ];

  const pets = [];

  for (let i = 0; i < count; i++) {
    pets.push({
      _id: new mongoose.Types.ObjectId(),
      name: names[Math.floor(Math.random() * names.length)],
      specie: species[Math.floor(Math.random() * species.length)],
      birthDate: new Date(Date.now() - Math.floor(Math.random() * 1e11)),
      adopted: false,
      owner: null,
      image: images[0]
    });
  }

  return pets;
}

export { generateMockUsers, generateMockPets };
