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
echo "   Watch Together - Setup Script"
echo "======================================"
echo -e "${NC}"

# Check if Node.js is installed
echo -e "${YELLOW}Checking prerequisites...${NC}"
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version)
echo -e "${GREEN}✓ Node.js installed: $NODE_VERSION${NC}"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo -e "${RED}❌ npm is not installed!${NC}"
    exit 1
fi

NPM_VERSION=$(npm --version)
echo -e "${GREEN}✓ npm installed: $NPM_VERSION${NC}"
echo ""

# Function to install dependencies
install_dependencies() {
    local dir=$1
    local name=$2

    echo -e "${YELLOW}Installing $name dependencies...${NC}"
    cd "$dir"

    if [ -d "node_modules" ]; then
        echo -e "${BLUE}Dependencies already installed, skipping...${NC}"
    else
        npm install
        if [ $? -eq 0 ]; then
            echo -e "${GREEN}✓ $name dependencies installed successfully!${NC}"
        else
            echo -e "${RED}❌ Failed to install $name dependencies${NC}"
            exit 1
        fi
    fi

    cd ..
    echo ""
}

# Install server dependencies
echo -e "${BLUE}======================================"
echo "   Installing Server Dependencies"
echo "======================================${NC}"
install_dependencies "server" "Server"

# Install client dependencies
echo -e "${BLUE}======================================"
echo "   Installing Client Dependencies"
echo "======================================${NC}"
install_dependencies "client" "Client"

# Create .env files if they don't exist
echo -e "${YELLOW}Setting up environment files...${NC}"

if [ ! -f "server/.env" ] && [ -f "server/.env.example" ]; then
    cp server/.env.example server/.env
    echo -e "${GREEN}✓ Created server/.env from .env.example${NC}"
fi

if [ ! -f "client/.env" ] && [ -f "client/.env.example" ]; then
    cp client/.env.example client/.env
    echo -e "${GREEN}✓ Created client/.env from .env.example${NC}"
fi

echo ""
echo -e "${GREEN}======================================"
echo "   Setup Complete! 🎉"
echo "======================================${NC}"
echo ""
echo -e "${BLUE}To start the application:${NC}"
echo ""
echo -e "${YELLOW}Option 1: Start both servers together${NC}"
echo "  Terminal 1:"
echo "    cd server && npm start"
echo "  Terminal 2:"
echo "    cd client && npm run dev"
echo ""
echo -e "${YELLOW}Option 2: Use the start script${NC}"
echo "  ./start.sh"
echo ""
echo -e "${BLUE}The application will be available at:${NC}"
echo "  Client: http://localhost:5173"
echo "  Server: http://localhost:3001"
echo ""
echo -e "${GREEN}Happy watching together! 🍿${NC}"
