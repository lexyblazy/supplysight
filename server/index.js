const express = require("express");
const cors = require("cors");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@as-integrations/express5");
const sampleData = require("./data");

const typeDefs = `#graphql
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
`;

// Helper function to calculate status
const calculateStatus = (stock, demand) => {
  if (stock > demand) return "Healthy";
  if (stock === demand) return "Low";
  return "Critical";
};

// Add status to each product
let products = sampleData.map((product) => ({
  ...product,
  status: calculateStatus(product.stock, product.demand),
}));

const resolvers = {
  Query: {
    products: (_, { search, warehouse, status }) => {
      let filteredProducts = [...products];

      if (search) {
        const searchLower = search.toLowerCase();
        filteredProducts = filteredProducts.filter(
          (product) =>
            product.name.toLowerCase().includes(searchLower) ||
            product.sku.toLowerCase().includes(searchLower) ||
            product.id.toLowerCase().includes(searchLower)
        );
      }

      if (warehouse && warehouse !== "All") {
        filteredProducts = filteredProducts.filter(
          (product) => product.warehouse === warehouse
        );
      }

      if (status && status !== "All") {
        filteredProducts = filteredProducts.filter(
          (product) => product.status === status
        );
      }

      return filteredProducts;
    },

    kpis: () => {
      const totalStock = products.reduce(
        (sum, product) => sum + product.stock,
        0
      );
      const totalDemand = products.reduce(
        (sum, product) => sum + product.demand,
        0
      );
      const fillRate =
        totalDemand > 0
          ? (products.reduce(
              (sum, product) => sum + Math.min(product.stock, product.demand),
              0
            ) /
              totalDemand) *
            100
          : 0;

      return {
        totalStock,
        totalDemand,
        fillRate: Math.round(fillRate * 100) / 100,
      };
    },

    warehouses: () => {
      return [...new Set(products.map((product) => product.warehouse))];
    },
  },

  Mutation: {
    updateDemand: (_, { productId, newDemand }) => {
      const productIndex = products.findIndex((p) => p.id === productId);
      if (productIndex === -1) {
        throw new Error("Product not found");
      }

      products[productIndex] = {
        ...products[productIndex],
        demand: newDemand,
        status: calculateStatus(products[productIndex].stock, newDemand),
      };

      return products[productIndex];
    },

    transferStock: (_, { productId, newStock }) => {
      const productIndex = products.findIndex((p) => p.id === productId);
      if (productIndex === -1) {
        throw new Error("Product not found");
      }

      products[productIndex] = {
        ...products[productIndex],
        stock: newStock,
        status: calculateStatus(newStock, products[productIndex].demand),
      };

      return products[productIndex];
    },
  },
};

async function startServer() {
  const app = express();

  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });

  await server.start();

  app.use(cors());
  app.use(express.json());
  app.use("/graphql", expressMiddleware(server));

  const PORT = 4000;
  app.listen(PORT, () => {
    console.log(`🚀 GraphQL server ready at http://localhost:${PORT}/graphql`);
  });
}

startServer();
