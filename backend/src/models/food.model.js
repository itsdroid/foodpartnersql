const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Food = sequelize.define('Food', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    foodname: {
        type: DataTypes.STRING,
        allowNull: false
    },
    video: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    image: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    thumbnail: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0
    },
    ingredients: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    category: {
        type: DataTypes.STRING,
        defaultValue: 'Food'
    },
    likes: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    isAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    isReel: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    // Comments as JSONB array for flexibility
    comments: {
        type: DataTypes.JSONB,
        defaultValue: []
    },
    // Reel data as JSONB for flexibility
    reelData: {
        type: DataTypes.JSONB,
        defaultValue: {
            duration: 0,
            views: 0,
            shares: 0,
            hashtags: [],
            location: ''
        }
    },
    // Foreign key for food partner
    foodPartnerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'food_partners',
            key: 'id'
        }
    }
}, {
    tableName: 'foods',
    timestamps: true
});

module.exports = Food;