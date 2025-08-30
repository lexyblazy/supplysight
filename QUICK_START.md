# 🚀 Quick Start Guide

## Start the Application

### Option 1: Using the start script (Recommended)

```bash
./start.sh
```

### Option 2: Manual start

1. **Terminal 1 - Start GraphQL Server:**

   ```bash
   npm run server
   ```

   Server will be available at: http://localhost:4000/graphql

2. **Terminal 2 - Start React App:**
   ```bash
   npm start
   ```
   App will open at: http://localhost:3000

## What You'll See

✅ **Top Bar**: SupplySight logo with date range chips (7d/14d/30d)  
✅ **KPI Cards**: Total Stock (334), Total Demand (400), Fill Rate (58.5%)  
✅ **Line Chart**: Stock vs Demand visualization  
✅ **Filters**: Search box, warehouse dropdown, status dropdown  
✅ **Products Table**: 4 sample products with status pills  
✅ **Interactive Features**: Click any product row to open details drawer

## Sample Data Included

- **12mm Hex Bolt** (HEX-12-100) - BLR-A - Stock: 180, Demand: 120 → 🟢 Healthy
- **Steel Washer** (WSR-08-500) - BLR-A - Stock: 50, Demand: 80 → 🔴 Critical
- **M8 Nut** (NUT-08-200) - PNQ-C - Stock: 80, Demand: 80 → 🟡 Low
- **Bearing 608ZZ** (BRG-608-50) - DEL-B - Stock: 24, Demand: 120 → 🔴 Critical

## Features to Try

1. **Filtering**: Use the search box to find products by name/SKU/ID
2. **Status Filter**: Filter by Healthy/Low/Critical status
3. **Warehouse Filter**: Filter by specific warehouse
4. **Product Details**: Click any product row to see details
5. **Update Demand**: Use the drawer to change product demand
6. **Transfer Stock**: Use the drawer to update stock levels

## Troubleshooting

- **Port 3000 in use**: Kill existing process or use different port
- **Port 4000 in use**: Kill existing process or change server port
- **GraphQL errors**: Check server is running on port 4000
- **Build errors**: Run `npm install` to ensure all dependencies are installed

## Next Steps

Check out the full documentation in `README.md` and development notes in `NOTES.md` for more details about the implementation and future improvements.
