# Zomato Clone - Food Delivery Backend API

A comprehensive backend API for a food delivery platform similar to Zomato, built with Node.js, Express.js, and PostgreSQL. This project provides a complete solution for food ordering, restaurant management, user interactions, and analytics.

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technologies Used](#technologies-used)
4. [Installation & Setup](#installation--setup)
5. [API Endpoints](#api-endpoints)
6. [Database Schema](#database-schema)
7. [Authentication](#authentication)
8. [File Upload](#file-upload)
9. [Deployment](#deployment)
10. [Contributing](#contributing)
11. [References](#references)

## 🎯 Project Overview

This backend API serves as the foundation for a food delivery platform that connects customers with restaurants and food partners. The system supports user registration, food partner management, order processing, analytics, and interactive features like food reels and reviews.

### Key Components:
- **User Management**: Customer registration, authentication, and profile management
- **Food Partner System**: Restaurant registration and food item management
- **Food Catalog**: Comprehensive food items with images, videos, and detailed information
- **Order Management**: Complete order processing workflow
- **Analytics Dashboard**: Business insights and performance metrics
- **Interactive Features**: Food reels, reviews, likes, and social interactions

## ✨ Features

### 🔐 Authentication & Authorization
- JWT-based authentication for users and food partners
- Secure password hashing with bcrypt
- Role-based access control (Users vs Food Partners)
- Cookie-based session management

### 🍕 Food Management
- Create, read, update, delete food items
- Support for both regular food items and video reels
- Image and video upload capabilities
- Category-based food organization
- Search and filter functionality
- Pagination for large datasets

### 🏪 Restaurant Management
- Food partner registration and authentication
- Restaurant profile management
- Food item creation and management
- Order tracking and management

### 📊 Analytics & Reporting
- User interaction tracking
- Food performance analytics
- Business metrics and insights
- Real-time data processing

### 🎥 Social Features
- Food reels (video content)
- User reviews and ratings
- Like and save functionality
- Comment system for videos
- Hashtag support for content discovery

### 🛒 Order Management
- Complete order processing workflow
- Order status tracking
- Order history management
- Integration with payment systems

## 🛠 Technologies Used

### Backend Technologies
- **Node.js** - JavaScript runtime environment
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database management system
- **Sequelize** - Object-Relational Mapping (ORM) for Node.js

### Authentication & Security
- **JWT (JSON Web Tokens)** - Secure token-based authentication
- **bcrypt** - Password hashing and security
- **CORS** - Cross-Origin Resource Sharing configuration

### File Management
- **Multer** - File upload middleware
- **ImageKit** - Image and video storage service
- **UUID** - Unique identifier generation

### Development Tools
- **dotenv** - Environment variable management
- **cookie-parser** - Cookie parsing middleware

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- PostgreSQL database
- npm or yarn package manager

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Environment Configuration
Create a `.env` file in the root directory:
```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/database_name

# JWT Configuration
JWT_KEY=your_jwt_secret_key_here

# Server Configuration
PORT=3000

# Frontend Configuration
FRONTEND_ORIGIN=http://localhost:3000

# ImageKit Configuration (for file uploads)
IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint
```

### Step 4: Database Setup
```bash
# The application will automatically create tables on startup
# Ensure PostgreSQL is running and accessible
```

### Step 5: Start the Server
```bash
# Development mode
node server.js

# Or with environment variables
PORT=3000 node server.js
```

## 📡 API Endpoints

### Authentication Endpoints
```
POST /user/register          # User registration
POST /user/login             # User login
POST /user/logout            # User logout
POST /foodPartner/register   # Food partner registration
POST /foodPartner/login      # Food partner login
POST /foodPartner/logout     # Food partner logout
GET  /foodPartner/profile    # Get partner profile
```

### Food Management Endpoints
```
POST   /food/                # Create food item
GET    /food/items           # Get all food items
GET    /food/explore         # Explore food items with pagination
POST   /food/reels           # Create food reel
GET    /food/reels           # Get food reels
GET    /food/videos          # Get video content
GET    /food/search          # Search food items
DELETE /food/:foodId         # Delete food item
```

### Restaurant Management Endpoints
```
POST /foodPartner/restaurant # Register restaurant
GET  /restaurants            # List all restaurants
```

### User Interaction Endpoints
```
POST /user/like              # Like/unlike food item
POST /user/save              # Save/unsave food item
POST /user/cart              # Add to cart
GET  /user/interactions      # Get user interactions
```

### Analytics Endpoints
```
GET /analytics/user-stats    # User analytics
GET /analytics/food-stats    # Food performance analytics
GET /analytics/partner-stats # Partner analytics
```

## 🗄 Database Schema

### Core Tables
- **users** - Customer information and preferences
- **food_partners** - Restaurant and food partner data
- **foods** - Food items and reels
- **orders** - Order management
- **reviews** - User reviews and ratings
- **analytics** - Performance tracking data

### Key Relationships
- Users can have multiple orders
- Food partners can create multiple food items
- Food items belong to specific food partners
- Users can interact with multiple food items (likes, saves, cart)

## 🔐 Authentication

### User Authentication Flow
1. User registers with email, password, and name
2. System validates input and creates user account
3. User logs in with credentials
4. JWT token is generated and stored in HTTP-only cookies
5. Token is validated on subsequent requests

### Food Partner Authentication Flow
1. Food partner registers with business details
2. System validates and creates partner account
3. Partner logs in with credentials
4. JWT token is generated for partner access
5. Partner can manage restaurants and food items

### Security Features
- Password hashing with bcrypt
- JWT token expiration
- HTTP-only cookies for token storage
- CORS configuration for secure cross-origin requests
- Input validation and sanitization

## 📁 File Upload

### Supported File Types
- **Images**: JPEG, PNG, GIF for food thumbnails
- **Videos**: MP4, MOV for food reels
- **Maximum file size**: Configurable via ImageKit settings

### Upload Process
1. Files are processed using Multer middleware
2. Files are uploaded to ImageKit storage service
3. URLs are returned and stored in database
4. Files are accessible via CDN for fast delivery

## 🚀 Deployment

### Environment Setup
1. Set up PostgreSQL database (local or cloud)
2. Configure environment variables
3. Set up ImageKit account for file storage
4. Configure CORS for production domains

### Production Considerations
- Use environment variables for sensitive data
- Enable HTTPS for secure communication
- Configure proper CORS origins
- Set up database connection pooling
- Implement proper error logging
- Use process managers like PM2

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📚 References

### Learning Resources
1. **Node.js and Express.js Tutorials**
   - Website: https://www.youtube.com/playlist?list=PL5BFcXE899zxVrWaO3Ul6ly2SVJMnJFOr
   - Description: Comprehensive tutorials for backend development

2. **Database Management Systems**
   - Website: http://www.slideshare.net
   - Description: Database design and management documentation

3. **Web Development Technologies**
   - Website: http://www.w3schools.com
   - Technologies: MySQL, JavaScript, jQuery, PHP, HTML, CSS3
   - Description: Comprehensive web development tutorials

4. **PHP and MySQL Video Tutorials**
   - Website: http://www.freehinditutorial.com, http://www.youtube.com
   - Description: Video-based learning for PHP and MySQL

5. **E-Commerce and Online Systems**
   - Veneeva, V. (2006), "E-Banking (Online Banking) and Its Role in Today's Society", Ezine articles
   - Description: Research on online transaction systems

6. **JavaScript Validation**
   - Website: http://stackoverflow.com/questions/3937513/javascript-validation-for-empty-input-field
   - Description: Input validation techniques

7. **Form Validation Best Practices**
   - Website: http://webcheatsheet.com/javascript/form_validation.php
   - Description: Password, email, and phone number validation

### Technical Documentation
- [Express.js Documentation](https://expressjs.com/)
- [Sequelize Documentation](https://sequelize.org/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT Documentation](https://jwt.io/)
- [ImageKit Documentation](https://docs.imagekit.io/)

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Your Name** - *Initial work* - [YourGitHub](https://github.com/yourusername)

## 🙏 Acknowledgments

- Thanks to all the open-source contributors
- Special thanks to the Express.js and Sequelize communities
- Inspiration from food delivery platforms like Zomato and Swiggy

---

**Note**: This is a backend API project. For a complete food delivery application, you'll need to integrate this with a frontend application (React, Vue.js, or mobile app) and a payment gateway.
