const { Sequelize } = require('sequelize');
require("dotenv").config();

// PostgreSQL connection string from Neon
const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_w1WOtHGXZc7A@ep-divine-frost-adwn90id-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

// Create Sequelize instance
const sequelize = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    logging: false, // Set to console.log to see SQL queries
    dialectOptions: {
        ssl: {
            require: true,
            rejectUnauthorized: false
        }
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

async function connectDB() {
    try {
        await sequelize.authenticate();
        console.log('Connected to PostgreSQL database successfully');

        // Sync all models (create tables if they don't exist)
        await sequelize.sync({ alter: true });
        console.log('Database tables synchronized');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

module.exports = { connectDB, sequelize };