// const bcrypt = require('bcrypt');

// function getRandomRole() {
//   return Math.random() < 0.5 ? 'user' : 'admin';
// }

// async function generateMockUsers(count = 50) {
//   const users = [];
//   for (let i = 0; i < count; i++) {
//     const user = {
//       _id: `mocked_id_${i}`, 
//       email: `user${i}@mock.com`,
//       password: await bcrypt.hash('coder123', 10),
//       role: getRandomRole(),
//       pets: [],
//       name: `User ${i}`,
//       createdAt: new Date(),
//       updatedAt: new Date(),
//     };
//     users.push(user);
//   }
//   return users;
// }

// module.exports = {
//   generateMockUsers,
// };
