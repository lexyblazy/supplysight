import React, { useState } from 'react';
import { useQuery } from '@apollo/client/react';
import { gql } from '@apollo/client';
import TopBar from './components/TopBar';
import KPICards from './components/KPICards';
import Filters from './components/Filters';
import ProductsTable from './components/ProductsTable';
import ProductDrawer from './components/ProductDrawer';
import LineChart from './components/LineChart';

const GET_PRODUCTS = gql`
  query GetProducts($search: String, $warehouse: String, $status: String) {
    products(search: $search, warehouse: $warehouse, status: $status) {
      id
      name
      sku
      warehouse
      stock
      demand
      status
    }
  }
`;

const GET_KPIS = gql`
  query GetKPIs {
    kpis {
      totalStock
      totalDemand
      fillRate
    }
  }
`;

const GET_WAREHOUSES = gql`
  query GetWarehouses {
    warehouses
  }
`;

function App() {
  const [search, setSearch] = useState('');
  const [warehouse, setWarehouse] = useState('All');
  const [status, setStatus] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const { data: productsData, loading: productsLoading, error: productsError } = useQuery<any>(GET_PRODUCTS, {
    variables: { search, warehouse, status }
  });

  const { data: kpisData, loading: kpisLoading } = useQuery<any>(GET_KPIS);
  const { data: warehousesData } = useQuery<any>(GET_WAREHOUSES);

  const handleProductClick = (product: any) => {
    setSelectedProduct(product);
    setIsDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setIsDrawerOpen(false);
    setSelectedProduct(null);
  };

  if (productsError) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-4">Error Loading Data</h2>
          <p className="text-gray-600">{productsError.message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <TopBar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <KPICards data={kpisData?.kpis} loading={kpisLoading} />
        
        <div className="mt-8">
          <LineChart data={productsData?.products || []} />
        </div>
        
        <div className="mt-8">
          <Filters
            search={search}
            setSearch={setSearch}
            warehouse={warehouse}
            setWarehouse={setWarehouse}
            status={status}
            setStatus={setStatus}
            warehouses={warehousesData?.warehouses || []}
          />
        </div>
        
        <div className="mt-6">
          <ProductsTable
            products={productsData?.products || []}
            loading={productsLoading}
            onProductClick={handleProductClick}
          />
        </div>
      </div>

      <ProductDrawer
        isOpen={isDrawerOpen}
        onClose={handleDrawerClose}
        product={selectedProduct}
      />
    </div>
  );
}

export default App; 