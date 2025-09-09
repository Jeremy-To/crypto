#!/bin/bash

# Quick Setup Script for Private Blockchain
echo "🚀 Quick Private Blockchain Setup"
echo "=================================="

# Make scripts executable
chmod +x setup-ganache.sh
chmod +x setup-geth.sh

echo "Choose your blockchain setup:"
echo "1. Ganache (Fastest - 30 seconds)"
echo "2. Hardhat (Development focused)"
echo "3. Geth (Production-like)"
echo "4. Docker setup"
echo "5. Install all dependencies"

read -p "Enter your choice (1-5): " choice

case $choice in
    1)
        echo "Setting up Ganache..."
        ./setup-ganache.sh
        ;;
    2)
        echo "Setting up Hardhat..."
        npm install
        npx hardhat node
        ;;
    3)
        echo "Setting up Geth..."
        ./setup-geth.sh
        ;;
    4)
        echo "Starting Docker containers..."
        docker-compose up -d ganache
        echo "Ganache running at http://localhost:8545"
        ;;
    5)
        echo "Installing dependencies..."
        npm install
        echo "Dependencies installed. You can now use:"
        echo "  npm run ganache"
        echo "  npm run hardhat" 
        echo "  npm run geth"
        ;;
    *)
        echo "Invalid choice. Please run again."
        ;;
esac
