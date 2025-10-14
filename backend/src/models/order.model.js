const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const Order = sequelize.define('Order', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    totalAmount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled'),
        defaultValue: 'pending'
    },
    deliveryAddress: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    paymentMethod: {
        type: DataTypes.ENUM('cash', 'card', 'online'),
        defaultValue: 'cash'
    },
    paymentStatus: {
        type: DataTypes.ENUM('pending', 'paid', 'failed'),
        defaultValue: 'pending'
    },
    notes: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    // Order items as JSONB array for flexibility
    items: {
        type: DataTypes.JSONB,
        defaultValue: []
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
    foodPartnerId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'food_partners',
            key: 'id'
        }
    }
}, {
    tableName: 'orders',
    timestamps: true
});

module.exports = Order;


















