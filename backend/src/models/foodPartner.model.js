const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const FoodPartner = sequelize.define('FoodPartner', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    contactName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        allowNull: false
    },
    address: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true
    },
    partnerToken: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: true
    },
    // Restaurant information as JSONB for flexibility
    restaurant: {
        type: DataTypes.JSONB,
        defaultValue: {
            name: '',
            description: '',
            cuisine: '',
            location: '',
            image: '',
            isRegistered: false,
            registrationDate: null
        }
    }
}, {
    tableName: 'food_partners',
    timestamps: true
});

module.exports = FoodPartner;
