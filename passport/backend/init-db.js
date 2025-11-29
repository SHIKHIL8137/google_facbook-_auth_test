import sequelize from './config/db.config.js';
import User from './models/User.js';

const initializeDatabase = async () => {
  try {
    // Test the database connection
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    
    // Force sync all models (drops and recreates tables)
    // This will resolve any index limit issues by starting fresh
    await sequelize.sync({ force: true });
    console.log('All models were synchronized successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  } finally {
    await sequelize.close();
  }
};

initializeDatabase();