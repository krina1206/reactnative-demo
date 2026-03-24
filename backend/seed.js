const sequelize = require('./config/db');
const Designer = require('./models/Designer');

const seedData = [
  { name: 'Alice Johnson', location: 'New York', specialization: 'Interior Design', rating: 4.8 },
  { name: 'Bob Smith', location: 'London', specialization: 'Graphic Design', rating: 4.5 },
  { name: 'Charlie Davis', location: 'Paris', specialization: 'Fashion Design', rating: 4.9 },
  { name: 'Diana Ross', location: 'New York', specialization: 'Web Design', rating: 4.7 },
  { name: 'Eve Brown', location: 'London', specialization: 'Interior Design', rating: 4.6 },
];

const seed = async () => {
  try {
    await sequelize.sync({ force: true });
    await Designer.bulkCreate(seedData);
    console.log('Database seeded successfully!');
    process.exit();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seed();
