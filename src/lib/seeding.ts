import { seedDatabase } from '../utils/seeding';

(async () => {
  try {
    await seedDatabase();
    console.log('Database seeding successful.');
  } catch (err) {
    console.error('Database seeding failed:', err);
  }
})();