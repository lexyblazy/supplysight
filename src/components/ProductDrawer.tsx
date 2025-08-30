import React, { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';

const UPDATE_DEMAND = gql`
  mutation UpdateDemand($productId: ID!, $newDemand: Int!) {
    updateDemand(productId: $productId, newDemand: $newDemand) {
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

const TRANSFER_STOCK = gql`
  mutation TransferStock($productId: ID!, $newStock: Int!) {
    transferStock(productId: $productId, newStock: $newStock) {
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

interface Product {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  stock: number;
  demand: number;
  status: string;
}

interface ProductDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
}

const ProductDrawer: React.FC<ProductDrawerProps> = ({ isOpen, onClose, product }) => {
  const [newDemand, setNewDemand] = useState('');
  const [newStock, setNewStock] = useState('');
  const [activeTab, setActiveTab] = useState<'details' | 'demand' | 'stock'>('details');

  const [updateDemand] = useMutation(UPDATE_DEMAND, {
    refetchQueries: ['GetProducts', 'GetKPIs'],
  });

  const [transferStock] = useMutation(TRANSFER_STOCK, {
    refetchQueries: ['GetProducts', 'GetKPIs'],
  });

  const handleUpdateDemand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !newDemand) return;

    try {
      await updateDemand({
        variables: {
          productId: product.id,
          newDemand: parseInt(newDemand)
        }
      });
      setNewDemand('');
      alert('Demand updated successfully!');
    } catch (error) {
      alert('Error updating demand');
    }
  };

  const handleTransferStock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !newStock) return;

    try {
      await transferStock({
        variables: {
          productId: product.id,
          newStock: parseInt(newStock)
        }
      });
      setNewStock('');
      alert('Stock transferred successfully!');
    } catch (error) {
      alert('Error transferring stock');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Healthy':
        return 'bg-green-100 text-green-800';
      case 'Low':
        return 'bg-yellow-100 text-yellow-800';
      case 'Critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!product) return null;

  return (
    <div className={`fixed inset-0 z-50 overflow-hidden ${isOpen ? 'block' : 'hidden'}`}>
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={onClose}></div>
        
        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
          <div className="w-screen max-w-md">
            <div className="h-full flex flex-col bg-white shadow-xl">
              {/* Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-medium text-gray-900">Product Details</h2>
                  <button
                    onClick={onClose}
                    className="text-gray-400 hover:text-gray-500"
                  >
                    <XMarkIcon className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200">
                <nav className="-mb-px flex">
                  {[
                    { id: 'details', label: 'Details' },
                    { id: 'demand', label: 'Update Demand' },
                    { id: 'stock', label: 'Transfer Stock' }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`py-2 px-4 text-sm font-medium border-b-2 ${
                        activeTab === tab.id
                          ? 'border-primary-500 text-primary-600'
                          : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {activeTab === 'details' && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-500">{product.id}</p>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">SKU</label>
                        <p className="text-sm text-gray-900">{product.sku}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Warehouse</label>
                        <p className="text-sm text-gray-900">{product.warehouse}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Stock</label>
                        <p className="text-sm text-gray-900">{product.stock.toLocaleString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-700">Demand</label>
                        <p className="text-sm text-gray-900">{product.demand.toLocaleString()}</p>
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-gray-700">Status</label>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(product.status)}`}>
                        {product.status}
                      </span>
                    </div>
                  </div>
                )}

                {activeTab === 'demand' && (
                  <form onSubmit={handleUpdateDemand} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Current Demand: {product.demand.toLocaleString()}
                      </label>
                      <input
                        type="number"
                        value={newDemand}
                        onChange={(e) => setNewDemand(e.target.value)}
                        placeholder="Enter new demand"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                      Update Demand
                    </button>
                  </form>
                )}

                {activeTab === 'stock' && (
                  <form onSubmit={handleTransferStock} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700">
                        Current Stock: {product.stock.toLocaleString()}
                      </label>
                      <input
                        type="number"
                        value={newStock}
                        onChange={(e) => setNewStock(e.target.value)}
                        placeholder="Enter new stock level"
                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                    >
                      Transfer Stock
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDrawer; 