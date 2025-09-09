#!/bin/bash

# Geth Private Network Setup
# Creates a more production-like private blockchain

echo "🔗 Setting up Geth Private Blockchain Network..."

# Configuration
NETWORK_ID=2025
DATA_DIR="./blockchain-data"
KEYSTORE_DIR="./keystore"

# Check if geth is installed
if ! command -v geth &> /dev/null; then
    echo "❌ Geth not found. Please install it first:"
    echo "   macOS: brew install ethereum"
    echo "   Ubuntu: sudo apt-get install ethereum"
    echo "   Or download from: https://geth.ethereum.org/downloads/"
    exit 1
fi

# Create directories
mkdir -p $DATA_DIR
mkdir -p $KEYSTORE_DIR

echo "📁 Created directories: $DATA_DIR, $KEYSTORE_DIR"

# Initialize the blockchain with genesis block
echo "🏗️  Initializing blockchain with genesis.json..."
geth --datadir $DATA_DIR init genesis.json

# Create a new account (or use existing)
echo "👤 Creating validator account..."
if [ ! -f "$KEYSTORE_DIR/validator-key" ]; then
    echo "Please enter a password for the validator account:"
    geth --datadir $DATA_DIR account new --password <(echo "your-secure-password")
    echo "✅ Validator account created"
else
    echo "✅ Using existing validator account"
fi

# Get the account address (first account)
VALIDATOR_ADDRESS=$(geth --datadir $DATA_DIR account list | head -n 1 | sed 's/.*{\(.*\)}.*/\1/')
echo "🔑 Validator address: $VALIDATOR_ADDRESS"

# Update genesis.json with the validator address for Clique PoA
echo "🔧 Updating genesis.json with validator address..."
# Remove 0x prefix and pad to 64 characters, then add Clique signatures
PADDED_ADDRESS=$(echo $VALIDATOR_ADDRESS | sed 's/0x//' | tr '[:upper:]' '[:lower:]')
EXTRA_DATA="0x0000000000000000000000000000000000000000000000000000000000000000${PADDED_ADDRESS}0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000"

# Create updated genesis with proper extraData
jq --arg extraData "$EXTRA_DATA" '.extraData = $extraData' genesis.json > genesis-updated.json
mv genesis-updated.json genesis.json

# Re-initialize with updated genesis
geth --datadir $DATA_DIR init genesis.json

echo "🚀 Starting Geth private network..."
echo "   Network ID: $NETWORK_ID"
echo "   RPC: http://localhost:8545"
echo "   WebSocket: ws://localhost:8546"
echo "   Data directory: $DATA_DIR"

# Start geth with mining and RPC enabled
geth --datadir $DATA_DIR \
     --networkid $NETWORK_ID \
     --port 30303 \
     --http \
     --http.addr 0.0.0.0 \
     --http.port 8545 \
     --http.api eth,net,web3,personal,miner \
     --http.corsdomain "*" \
     --ws \
     --ws.addr 0.0.0.0 \
     --ws.port 8546 \
     --ws.api eth,net,web3,personal,miner \
     --ws.origins "*" \
     --mine \
     --miner.threads 1 \
     --miner.etherbase $VALIDATOR_ADDRESS \
     --unlock $VALIDATOR_ADDRESS \
     --password <(echo "your-secure-password") \
     --allow-insecure-unlock \
     --nodiscover \
     --maxpeers 0 \
     --verbosity 3

echo "✅ Geth private blockchain started successfully!"
