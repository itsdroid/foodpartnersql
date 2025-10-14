const { Op } = require('sequelize');
const Order = require('../models/order.model');
const Review = require('../models/review.model');
const Food = require('../models/food.model');
const Analytics = require('../models/analytics.model');
const User = require('../models/user.model');

// Get dashboard statistics for a food partner
async function getDashboardStats(req, res) {
    try {
        const foodPartnerId = req.foodPartner?.id;

        if (!foodPartnerId) {
            return res.status(401).json({ message: "Food partner authentication required" });
        }

        // Get total orders
        const totalOrders = await Order.count({
            where: { foodPartnerId: foodPartnerId }
        });

        // Get total revenue
        const revenueResult = await Order.sum('totalAmount', {
            where: { foodPartnerId: foodPartnerId }
        });
        const totalRevenue = revenueResult || 0;

        // Get average rating
        const ratingResult = await Review.findOne({
            where: { foodPartnerId: foodPartnerId },
            attributes: [
                [require('sequelize').fn('AVG', require('sequelize').col('rating')), 'average']
            ],
            raw: true
        });
        const averageRating = ratingResult ? Math.round(ratingResult.average * 10) / 10 : 0;

        // Get total food items
        const totalFoods = await Food.count({
            where: { foodPartnerId: foodPartnerId }
        });

        // Get recent orders
        const recentOrders = await Order.findAll({
            where: { foodPartnerId: foodPartnerId },
            include: [
                {
                    model: User,
                    as: 'user',
                    attributes: ['name', 'email']
                }
            ],
            order: [['createdAt', 'DESC']],
            limit: 5
        });

        // Get top performing food items (simplified)
        const topFoods = await Food.findAll({
            where: { foodPartnerId: foodPartnerId },
            attributes: ['foodname', 'likes'],
            order: [['likes', 'DESC']],
            limit: 5
        });

        // Get monthly revenue for chart (simplified - last 12 months)
        const monthlyRevenue = await Order.findAll({
            where: { foodPartnerId: foodPartnerId },
            attributes: [
                [require('sequelize').fn('DATE_TRUNC', 'month', require('sequelize').col('createdAt')), 'month'],
                [require('sequelize').fn('SUM', require('sequelize').col('totalAmount')), 'revenue']
            ],
            group: [require('sequelize').fn('DATE_TRUNC', 'month', require('sequelize').col('createdAt'))],
            order: [[require('sequelize').fn('DATE_TRUNC', 'month', require('sequelize').col('createdAt')), 'ASC']],
            limit: 12,
            raw: true
        });

        res.status(200).json({
            message: "Dashboard stats fetched successfully",
            stats: {
                totalOrders,
                totalRevenue,
                averageRating,
                totalFoods
            },
            recentOrders,
            topFoods,
            monthlyRevenue
        });
    } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        res.status(500).json({ message: "Error fetching dashboard statistics" });
    }
}

// Get analytics data for a specific period
async function getAnalytics(req, res) {
    try {
        const foodPartnerId = req.foodPartner?.id;
        const { period = '30' } = req.query; // days

        if (!foodPartnerId) {
            return res.status(401).json({ message: "Food partner authentication required" });
        }

        const startDate = new Date();
        startDate.setDate(startDate.getDate() - parseInt(period));

        // Get orders in period
        const ordersInPeriod = await Order.findAll({
            where: {
                foodPartnerId: foodPartnerId,
                createdAt: {
                    [Op.gte]: startDate
                }
            }
        });

        // Get reviews in period
        const reviewsInPeriod = await Review.findAll({
            where: {
                foodPartnerId: foodPartnerId,
                createdAt: {
                    [Op.gte]: startDate
                }
            }
        });

        // Calculate metrics
        const totalOrders = ordersInPeriod.length;
        const totalRevenue = ordersInPeriod.reduce((sum, order) => sum + parseFloat(order.totalAmount), 0);
        const averageRating = reviewsInPeriod.length > 0
            ? reviewsInPeriod.reduce((sum, review) => sum + review.rating, 0) / reviewsInPeriod.length
            : 0;

        // Get daily breakdown (simplified)
        const dailyStats = await Order.findAll({
            where: {
                foodPartnerId: foodPartnerId,
                createdAt: {
                    [Op.gte]: startDate
                }
            },
            attributes: [
                [require('sequelize').fn('DATE', require('sequelize').col('createdAt')), 'date'],
                [require('sequelize').fn('COUNT', require('sequelize').col('id')), 'orders'],
                [require('sequelize').fn('SUM', require('sequelize').col('totalAmount')), 'revenue']
            ],
            group: [require('sequelize').fn('DATE', require('sequelize').col('createdAt'))],
            order: [[require('sequelize').fn('DATE', require('sequelize').col('createdAt')), 'ASC']],
            raw: true
        });

        res.status(200).json({
            message: "Analytics data fetched successfully",
            period: parseInt(period),
            metrics: {
                totalOrders,
                totalRevenue,
                averageRating,
                totalReviews: reviewsInPeriod.length
            },
            dailyStats
        });
    } catch (error) {
        console.error('Error fetching analytics:', error);
        res.status(500).json({ message: "Error fetching analytics data" });
    }
}

module.exports = {
    getDashboardStats,
    getAnalytics
};
