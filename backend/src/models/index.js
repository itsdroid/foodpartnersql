const { sequelize } = require('../db/db');

// Import all models
const User = require('./user.model');
const FoodPartner = require('./foodPartner.model');
const Food = require('./food.model');
const Order = require('./order.model');
const Review = require('./review.model');
const Analytics = require('./analytics.model');

// Define associations
// User associations
User.hasMany(Order, { foreignKey: 'userId', as: 'orders' });
User.hasMany(Review, { foreignKey: 'userId', as: 'reviews' });

// FoodPartner associations
FoodPartner.hasMany(Food, { foreignKey: 'foodPartnerId', as: 'foods' });
FoodPartner.hasMany(Order, { foreignKey: 'foodPartnerId', as: 'orders' });
FoodPartner.hasMany(Review, { foreignKey: 'foodPartnerId', as: 'reviews' });
FoodPartner.hasMany(Analytics, { foreignKey: 'foodPartnerId', as: 'analytics' });

// Food associations
Food.belongsTo(FoodPartner, { foreignKey: 'foodPartnerId', as: 'foodPartner' });
Food.hasMany(Review, { foreignKey: 'foodItemId', as: 'reviews' });

// Order associations
Order.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Order.belongsTo(FoodPartner, { foreignKey: 'foodPartnerId', as: 'foodPartner' });
Order.hasMany(Review, { foreignKey: 'orderId', as: 'reviews' });

// Review associations
Review.belongsTo(User, { foreignKey: 'userId', as: 'user' });
Review.belongsTo(Food, { foreignKey: 'foodItemId', as: 'foodItem' });
Review.belongsTo(FoodPartner, { foreignKey: 'foodPartnerId', as: 'foodPartner' });
Review.belongsTo(Order, { foreignKey: 'orderId', as: 'order' });

// Analytics associations
Analytics.belongsTo(FoodPartner, { foreignKey: 'foodPartnerId', as: 'foodPartner' });

module.exports = {
    sequelize,
    User,
    FoodPartner,
    Food,
    Order,
    Review,
    Analytics
};
