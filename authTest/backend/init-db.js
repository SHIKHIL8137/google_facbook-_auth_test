import sequelize from './config/db.config.js';
import User from './models/User.js';

const initDb = async () => {
  try {
    // Test the database connection
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    
    // Sync the models to create tables
    await sequelize.sync({ alter: true });
    console.log('Database synced successfully.');
    
    process.exit(0);
  } catch (error) {
    console.error('Unable to initialize database:', error);
    process.exit(1);
  }
};

initDb();