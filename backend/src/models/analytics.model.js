const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Analytics = sequelize.define('Analytics', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },
    // Metrics as JSONB for flexibility
    metrics: {
        type: DataTypes.JSONB,
        defaultValue: {
            totalOrders: 0,
            totalRevenue: 0,
            totalViews: 0,
            totalLikes: 0,
            totalShares: 0,
            averageRating: 0,
            totalReviews: 0
        }
    },
    // Foreign key
    foodPartnerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'food_partners',
            key: 'id'
        }
    }
}, {
    tableName: 'analytics',
    timestamps: true,
    indexes: [
        {
            fields: ['foodPartnerId', 'date']
        }
    ]
});

module.exports = Analytics;


















