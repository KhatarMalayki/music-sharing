#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Banner
echo -e "${BLUE}"
echo "======================================"
echo "   Watch Together - Start Script"
echo "======================================"
echo -e "${NC}"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✓ Node.js found: $(node --version)${NC}"
echo ""

# Check if dependencies are installed
if [ ! -d "server/node_modules" ]; then
    echo -e "${YELLOW}Server dependencies not found. Installing...${NC}"
    cd server && npm install && cd ..
    echo ""
fi

if [ ! -d "client/node_modules" ]; then
    echo -e "${YELLOW}Client dependencies not found. Installing...${NC}"
    cd client && npm install && cd ..
    echo ""
fi

echo -e "${BLUE}======================================"
echo "   Starting Watch Together App"
echo "======================================${NC}"
echo ""
echo -e "${GREEN}Server will start on: http://localhost:3001${NC}"
echo -e "${GREEN}Client will start on: http://localhost:5173${NC}"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop both servers${NC}"
echo ""

# Trap Ctrl+C to kill all child processes
trap 'kill 0' SIGINT

# Start server in background
cd server
npm start &
SERVER_PID=$!
cd ..

# Wait a bit for server to start
sleep 3

# Start client in background
cd client
npm run dev &
CLIENT_PID=$!
cd ..

echo ""
echo -e "${GREEN}✓ Both servers are running!${NC}"
echo ""
echo -e "${BLUE}Server PID: $SERVER_PID${NC}"
echo -e "${BLUE}Client PID: $CLIENT_PID${NC}"
echo ""
echo -e "${YELLOW}Open your browser at: http://localhost:5173${NC}"
echo ""

# Wait for both processes
wait
