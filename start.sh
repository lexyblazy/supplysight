#!/bin/bash

echo "🚀 Starting SupplySight Dashboard..."

# Start GraphQL server in background
echo "📡 Starting GraphQL server on http://localhost:4000/graphql"
npm run server &
SERVER_PID=$!

# Wait a moment for server to start
sleep 3

# Start React app
echo "⚛️  Starting React app on http://localhost:3000"
npm start

# Cleanup on exit
trap "kill $SERVER_PID" EXIT 