# SupplySight Dashboard

A React-based inventory management dashboard with GraphQL backend, built for the SupplySight supply chain platform.

## Features

- 📊 **KPI Dashboard**: Total Stock, Total Demand, and Fill Rate metrics
- 📈 **Interactive Charts**: Stock vs Demand trend visualization
- 🔍 **Advanced Filtering**: Search by name/SKU/ID, filter by warehouse and status
- 📋 **Product Table**: Paginated table with status indicators
- 🎯 **Status Management**: Automatic status calculation (Healthy/Low/Critical)
- ✏️ **Product Management**: Update demand and transfer stock via side drawer
- 🎨 **Modern UI**: Built with Tailwind CSS and Heroicons

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Apollo Server, Express, GraphQL
- **Charts**: Recharts
- **Icons**: Heroicons
- **UI Components**: Headless UI

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

1. **Start the GraphQL Server** (in one terminal):
   ```bash
   npm run server
   ```
   The server will start on `http://localhost:4000/graphql`

2. **Start the React App** (in another terminal):
   ```bash
   npm start
   ```
   The app will open on `http://localhost:3000`

## Project Structure

```
supplysight-dashboard/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── TopBar.tsx          # Header with logo and date range
│   │   ├── KPICards.tsx        # KPI metrics display
│   │   ├── Filters.tsx         # Search and filter controls
│   │   ├── ProductsTable.tsx   # Product data table
│   │   ├── LineChart.tsx       # Stock vs Demand chart
│   │   └── ProductDrawer.tsx    # Product details and forms
│   ├── App.tsx                 # Main application component
│   ├── index.tsx               # Application entry point
│   └── index.css               # Global styles with Tailwind
├── server/
│   └── index.js                # GraphQL server with mock data
└── package.json
```

## GraphQL Schema

The application uses a GraphQL API with the following schema:

```graphql
type Product {
  id: ID!
  name: String!
  sku: String!
  warehouse: String!
  stock: Int!
  demand: Int!
  status: String!
}

type KPI {
  totalStock: Int!
  totalDemand: Int!
  fillRate: Float!
}

type Query {
  products(search: String, warehouse: String, status: String): [Product!]!
  kpis: KPI!
  warehouses: [String!]!
}

type Mutation {
  updateDemand(productId: ID!, newDemand: Int!): Product!
  transferStock(productId: ID!, newStock: Int!): Product!
}
```

## Business Logic

### Status Calculation
- **🟢 Healthy**: stock > demand
- **🟡 Low**: stock = demand  
- **🔴 Critical**: stock < demand

### Fill Rate Formula
```
Fill Rate = (sum(min(stock, demand)) / sum(demand)) * 100%
```

## Sample Data

The application comes with sample inventory data:
- 12mm Hex Bolt (HEX-12-100) - BLR-A - Stock: 180, Demand: 120
- Steel Washer (WSR-08-500) - BLR-A - Stock: 50, Demand: 80
- M8 Nut (NUT-08-200) - PNQ-C - Stock: 80, Demand: 80
- Bearing 608ZZ (BRG-608-50) - DEL-B - Stock: 24, Demand: 120

## Available Scripts

- `npm start` - Start the React development server
- `npm run build` - Build the app for production
- `npm run server` - Start the GraphQL server
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

## Features Implemented

✅ **Dashboard Layout**: Top bar with SupplySight logo and date range chips  
✅ **KPI Cards**: Total Stock, Total Demand, and Fill Rate calculations  
✅ **Line Chart**: Stock vs Demand trend visualization  
✅ **Filters**: Search box and dropdown filters for warehouse/status  
✅ **Products Table**: Paginated table with status pills  
✅ **Status Logic**: Automatic Healthy/Low/Critical status calculation  
✅ **Product Drawer**: Right-side drawer with product details and forms  
✅ **GraphQL Integration**: Complete queries and mutations  
✅ **Responsive Design**: Mobile-friendly layout  
✅ **Loading States**: Skeleton loading for better UX  
✅ **Error Handling**: Graceful error states  

## Future Improvements

With more time, I would add:
- Add an PostgreSQL database to store items
- Real-time updates with GraphQL subscriptions
- Advanced charting options (bar charts, pie charts)
- Export functionality (CSV, PDF)
- User authentication and authorization
- More sophisticated filtering and sorting
- Bulk operations for multiple products
- Audit trail for changes
- Performance optimizations (virtual scrolling for large datasets) 