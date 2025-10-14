const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Review = sequelize.define('Review', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    rating: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 5
        }
    },
    comment: {
        type: DataTypes.TEXT,
        allowNull: true,
        validate: {
            len: [0, 500]
        }
    },
    // Foreign keys
    userId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    foodItemId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'foods',
            key: 'id'
        }
    },
    foodPartnerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'food_partners',
            key: 'id'
        }
    },
    orderId: {
        type: DataTypes.UUID,
        allowNull: true,
        references: {
            model: 'orders',
            key: 'id'
        }
    }
}, {
    tableName: 'reviews',
    timestamps: true,
    indexes: [
        {
            unique: true,
            fields: ['userId', 'foodItemId']
        }
    ]
});

module.exports = Review;


















