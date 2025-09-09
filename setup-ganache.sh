#!/bin/bash

# Ganache CLI Setup - Fastest and Simplest Option
# This creates a private blockchain in seconds with free transactions

echo "🚀 Setting up Ganache Private Blockchain..."

# Install Ganache CLI if not already installed
if ! command -v ganache &> /dev/null; then
    echo "Installing Ganache CLI..."
    npm install -g ganache-cli
fi

# Configuration for low fees and fast mining
CHAIN_ID=2025
ACCOUNTS=10
ETHER_BALANCE=1000
GAS_PRICE=1  # 1 wei - extremely low fees
GAS_LIMIT=8000000
BLOCK_TIME=1  # 1 second block time

echo "Starting Ganache with the following configuration:"
echo "  Chain ID: $CHAIN_ID"
echo "  Accounts: $ACCOUNTS"
echo "  ETH per account: $ETHER_BALANCE"
echo "  Gas Price: $GAS_PRICE wei (practically free)"
echo "  Gas Limit: $GAS_LIMIT"
echo "  Block Time: $BLOCK_TIME seconds"

# Start Ganache
ganache \
  --host 0.0.0.0 \
  --port 8545 \
  --networkId $CHAIN_ID \
  --chainId $CHAIN_ID \
  --accounts $ACCOUNTS \
  --defaultBalanceEther $ETHER_BALANCE \
  --gasPrice $GAS_PRICE \
  --gasLimit $GAS_LIMIT \
  --blockTime $BLOCK_TIME \
  --deterministic \
  --mnemonic "test test test test test test test test test test test junk"

echo "✅ Ganache blockchain running at http://localhost:8545"
echo "📝 Use Chain ID: $CHAIN_ID when connecting with MetaMask"
