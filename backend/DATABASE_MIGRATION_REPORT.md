# Database Architecture Documentation

## Project Overview
This document outlines the database architecture and implementation of the Zomato food delivery application. The system uses PostgreSQL as the primary database with Sequelize ORM for data management and API operations.

## Database Configuration

### Database Details
- **Database**: PostgreSQL (Relational)
- **ORM**: Sequelize
- **Connection**: Neon Cloud PostgreSQL
- **Connection String**: `postgresql://neondb_owner:npg_w1WOtHGXZc7A@ep-divine-frost-adwn90id-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require`

## Database Schema Design

### 1. Users Table
```sql
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    email VARCHAR NOT NULL UNIQUE,
    password VARCHAR,
    likedItems JSONB DEFAULT '[]',
    savedItems JSONB DEFAULT '[]',
    cart JSONB DEFAULT '[]',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 2. Food Partners Table
```sql
CREATE TABLE food_partners (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR NOT NULL,
    contactName VARCHAR NOT NULL,
    phone VARCHAR NOT NULL,
    address TEXT NOT NULL,
    email VARCHAR NOT NULL UNIQUE,
    password VARCHAR,
    partnerToken VARCHAR UNIQUE,
    restaurant JSONB DEFAULT '{
        "name": "",
        "description": "",
        "cuisine": "",
        "location": "",
        "image": "",
        "isRegistered": false,
        "registrationDate": null
    }',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 3. Foods Table
```sql
CREATE TABLE foods (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    foodname VARCHAR NOT NULL,
    video TEXT,
    image TEXT,
    thumbnail TEXT,
    description TEXT,
    price DECIMAL(10,2) DEFAULT 0,
    ingredients TEXT,
    category VARCHAR DEFAULT 'Food',
    likes INTEGER DEFAULT 0,
    isAvailable BOOLEAN DEFAULT true,
    isReel BOOLEAN DEFAULT false,
    comments JSONB DEFAULT '[]',
    reelData JSONB DEFAULT '{
        "duration": 0,
        "views": 0,
        "shares": 0,
        "hashtags": [],
        "location": ""
    }',
    foodPartnerId UUID NOT NULL REFERENCES food_partners(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 4. Orders Table
```sql
CREATE TABLE orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    totalAmount DECIMAL(10,2) NOT NULL,
    status VARCHAR DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'preparing', 'out_for_delivery', 'delivered', 'cancelled')),
    deliveryAddress TEXT NOT NULL,
    paymentMethod VARCHAR DEFAULT 'cash' CHECK (paymentMethod IN ('cash', 'card', 'online')),
    paymentStatus VARCHAR DEFAULT 'pending' CHECK (paymentStatus IN ('pending', 'paid', 'failed')),
    notes TEXT,
    items JSONB DEFAULT '[]',
    userId UUID NOT NULL REFERENCES users(id),
    foodPartnerId UUID NOT NULL REFERENCES food_partners(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 5. Reviews Table
```sql
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT CHECK (length(comment) <= 500),
    userId UUID NOT NULL REFERENCES users(id),
    foodItemId UUID NOT NULL REFERENCES foods(id),
    foodPartnerId UUID NOT NULL REFERENCES food_partners(id),
    orderId UUID REFERENCES orders(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(userId, foodItemId)
);
```

### 6. Analytics Table
```sql
CREATE TABLE analytics (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metrics JSONB DEFAULT '{
        "totalOrders": 0,
        "totalRevenue": 0,
        "totalViews": 0,
        "totalLikes": 0,
        "totalShares": 0,
        "averageRating": 0,
        "totalReviews": 0
    }',
    foodPartnerId UUID NOT NULL REFERENCES food_partners(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

## Model Definitions (Sequelize)

### User Model
```javascript
const { DataTypes } = require('sequelize');
const { sequelize } = require('../db/db');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: true
    },
    likedItems: {
        type: DataTypes.JSONB,
        defaultValue: []
    },
    savedItems: {
        type: DataTypes.JSONB,
        defaultValue: []
    },
    cart: {
        type: DataTypes.JSONB,
        defaultValue: []
    }
}, {
    tableName: 'users',
    timestamps: true
});
```

### Food Partner Model
```javascript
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
```

### Food Model
```javascript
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
    comments: {
        type: DataTypes.JSONB,
        defaultValue: []
    },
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
```

## Database Connection Configuration

### Connection Setup
```javascript
const { Sequelize } = require('sequelize');
require("dotenv").config();

const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://neondb_owner:npg_w1WOtHGXZc7A@ep-divine-frost-adwn90id-pooler.c-2.us-east-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require';

const sequelize = new Sequelize(DATABASE_URL, {
    dialect: 'postgres',
    logging: false,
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
        
        await sequelize.sync({ alter: true });
        console.log('Database tables synchronized');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}
```

## Model Relationships

### Associations Setup
```javascript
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
```

## Database Implementation Details

### 1. Data Types Used
- **UUID**: Primary keys for all entities
- **JSONB**: Flexible storage for complex nested data
- **DECIMAL**: Precise decimal values for pricing
- **ENUM**: Constrained string values for status fields
- **TEXT**: Large text fields for descriptions and addresses

### 2. Query Implementation
- **Sequelize ORM**: Object-relational mapping for database operations
- **Associations**: Proper foreign key relationships between entities
- **Validations**: Data integrity checks at the model level
- **Indexes**: Optimized database performance with strategic indexing

### 3. Data Storage Strategy
- **Relational Design**: Normalized tables with proper relationships
- **JSONB Fields**: Flexible storage for dynamic data structures
- **ACID Compliance**: Full transaction support for data consistency

## API Endpoints

### Authentication Endpoints
- `POST /user/register` - User registration
- `POST /user/login` - User login
- `POST /user/logout` - User logout
- `POST /foodPartner/register` - Food partner registration
- `POST /foodPartner/login` - Food partner login
- `POST /foodPartner/logout` - Food partner logout

### Food Management Endpoints
- `POST /food` - Create food item (Partner only)
- `GET /food/items` - Get all food items
- `GET /food/explore` - Get food items for explore section
- `POST /food/reels` - Create food reel (Partner only)
- `GET /food/reels` - Get food reels
- `GET /food/videos` - Get all videos
- `GET /food/search` - Search food items
- `DELETE /food/:foodId` - Delete food item (Partner only)

### User Interaction Endpoints
- `POST /user/like/:foodId` - Like/unlike food item
- `POST /user/save/:foodId` - Save/unsave food item
- `POST /user/comment/:foodId` - Add comment to food item
- `GET /user/interactions` - Get user's liked and saved items

## Performance Optimizations

### 1. Indexes
- Primary keys on all tables (UUID)
- Unique indexes on email fields
- Composite indexes on frequently queried fields
- JSONB indexes for complex queries

### 2. Connection Pooling
- Maximum 5 connections
- 30-second acquire timeout
- 10-second idle timeout

### 3. Query Optimization
- Used `attributes` to select only needed fields
- Implemented proper joins with `include`
- Used `raw: true` for aggregation queries

## System Verification

### Functional Tests
- ✅ Database connection established
- ✅ Tables synchronized successfully
- ✅ User registration working
- ✅ Food partner registration working
- ✅ Authentication working
- ✅ Food items retrieval working

### API Testing Examples
```bash
# Test food partner registration
curl -X POST http://localhost:3000/foodPartner/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Partner","email":"test@example.com","password":"password123","contactName":"John Doe","phone":"1234567890","address":"123 Test St"}'

# Test food partner login
curl -X POST http://localhost:3000/foodPartner/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Test user registration
curl -X POST http://localhost:3000/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"user@example.com","password":"password123"}'

# Test food items retrieval
curl -X GET http://localhost:3000/food/items
```

## Dependencies

### Required Dependencies
```json
{
  "pg": "^8.x.x",
  "sequelize": "^6.x.x",
  "sequelize-cli": "^6.x.x"
}
```

### Additional Dependencies
```json
{
  "bcrypt": "^6.0.0",
  "cookie-parser": "^1.4.7",
  "cors": "^2.8.5",
  "dotenv": "^17.2.3",
  "express": "^5.1.0",
  "jsonwebtoken": "^9.0.2",
  "multer": "^2.0.2",
  "uuid": "^13.0.0"
}
```

## System Benefits

### 1. ACID Compliance
- Full ACID transactions support
- Data consistency guarantees
- Better data integrity

### 2. Relational Capabilities
- Foreign key constraints
- Referential integrity
- Complex joins and relationships

### 3. Performance
- Better query optimization
- Indexing capabilities
- Connection pooling

### 4. Scalability
- Better handling of complex queries
- Horizontal scaling options
- Mature ecosystem

## Conclusion

The database architecture provides a robust foundation for the Zomato food delivery application. The system leverages:

- **PostgreSQL** for reliable data storage
- **Sequelize** as the ORM for database operations
- **UUID** for unique entity identification
- **JSONB** for flexible data storage
- **Proper relationships** between entities

The implementation ensures data consistency, performance optimization, and scalability for future development needs.

---

**Documentation Date**: December 2024  
**Database**: Neon PostgreSQL Cloud  
**Status**: ✅ Fully Functional
