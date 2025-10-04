# PuddingmitGabel - Premium Pudding Website

A full-stack website for PuddingmitGabel, featuring a beautiful React frontend and Node.js backend with SQLite database.

## 🍮 Features

- **Modern Full-Stack Architecture**: React frontend with Node.js/Express backend
- **Product Catalog**: Display premium pudding products with descriptions and pricing
- **Shopping Cart**: Add products to cart and place orders
- **Order Management**: Complete order processing system
- **Responsive Design**: Beautiful UI that works on all devices
- **SQLite Database**: Lightweight database for storing products and orders

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install all dependencies**:
   ```bash
   npm run install:all
   ```

2. **Start the development servers**:
   ```bash
   npm run dev
   ```

This will start:
- Backend server on http://localhost:5000
- Frontend development server on http://localhost:5173

### Manual Installation

If you prefer to install dependencies manually:

1. **Install root dependencies**:
   ```bash
   npm install
   ```

2. **Install server dependencies**:
   ```bash
   cd server
   npm install
   cd ..
   ```

3. **Install client dependencies**:
   ```bash
   cd client
   npm install
   cd ..
   ```

4. **Start development servers**:
   ```bash
   npm run dev
   ```

## 📁 Project Structure

```
PmitG/
├── package.json                 # Root package.json with scripts
├── server/                      # Backend application
│   ├── package.json
│   ├── server.js               # Express server
│   ├── .env                    # Environment variables
│   └── database.db             # SQLite database (auto-created)
├── client/                     # Frontend React application
│   ├── package.json
│   ├── vite.config.js          # Vite configuration
│   ├── tailwind.config.js      # Tailwind CSS configuration
│   ├── index.html
│   └── src/
│       ├── App.jsx             # Main App component
│       ├── main.jsx            # React entry point
│       ├── index.css           # Global styles
│       ├── components/         # Reusable components
│       │   ├── Navbar.jsx
│       │   └── Cart.jsx
│       ├── pages/              # Page components
│       │   ├── Home.jsx
│       │   ├── Menu.jsx
│       │   ├── About.jsx
│       │   └── Contact.jsx
│       └── context/            # React context
│           └── CartContext.jsx
└── README.md
```

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and development server
- **Lucide React** - Beautiful icons
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express** - Web application framework
- **SQLite3** - Lightweight database
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🎨 Design System

The website uses a custom color palette based on pudding themes:

- **Primary Colors**: Warm pudding tones (oranges, browns)
- **Typography**: Clean, modern fonts with Inter as the primary typeface
- **Components**: Consistent button styles, cards, and form elements
- **Responsive**: Mobile-first design approach

## 📊 Database Schema

### Products Table
- `id` - Primary key
- `name` - Product name
- `description` - Product description
- `price` - Product price
- `image_url` - Product image URL
- `category` - Product category
- `created_at` - Timestamp

### Orders Table
- `id` - Primary key
- `customer_name` - Customer name
- `customer_email` - Customer email
- `customer_phone` - Customer phone
- `total_amount` - Order total
- `status` - Order status
- `created_at` - Timestamp

### Order Items Table
- `id` - Primary key
- `order_id` - Foreign key to orders
- `product_id` - Foreign key to products
- `quantity` - Item quantity
- `price` - Item price at time of order

## 🔧 Development

### Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:server` - Start only the backend server
- `npm run dev:client` - Start only the frontend development server
- `npm run build` - Build the frontend for production
- `npm start` - Start the production server
- `npm run install:all` - Install all dependencies

### API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/health` - Health check

## 🚀 Production Deployment

1. **Build the frontend**:
   ```bash
   npm run build
   ```

2. **Set environment variables**:
   ```bash
   export NODE_ENV=production
   export PORT=5000
   ```

3. **Start the production server**:
   ```bash
   npm start
   ```

## 🎯 Features in Detail

### Shopping Cart
- Add/remove products
- Update quantities
- Real-time total calculation
- Persistent cart state during session

### Order Processing
- Customer information collection
- Order confirmation
- Order history (for future admin panel)

### Responsive Design
- Mobile-first approach
- Tablet and desktop optimized
- Touch-friendly interface

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🍮 About PuddingmitGabel

PuddingmitGabel represents the perfect marriage of traditional pudding craftsmanship and modern web technology. Our website showcases premium puddings served with signature forks, creating an extraordinary dessert experience that has delighted customers for over 70 years.

---

**Happy Pudding Coding! 🍮✨**
