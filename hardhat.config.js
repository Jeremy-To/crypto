// Hardhat Network Configuration for Private Blockchain
// This provides a local development blockchain with instant mining

const { HardhatUserConfig } = require("hardhat/config");
require("@nomicfoundation/hardhat-toolbox");

const config = {
  solidity: {
    version: "0.8.19",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200
      }
    }
  },
  networks: {
    // Local development network
    hardhat: {
      chainId: 2025,
      gasPrice: 1, // 1 wei - extremely low fees
      initialBaseFeePerGas: 1,
      accounts: {
        count: 20,
        accountsBalance: "1000000000000000000000" // 1000 ETH per account
      },
      mining: {
        auto: true,
        interval: 1000 // 1 second block time
      }
    },
    
    // Alternative local network
    localhost: {
      url: "http://127.0.0.1:8545",
      chainId: 2025,
      gasPrice: 1,
      accounts: "remote" // Use accounts from the running node
    },
    
    // Ganache network
    ganache: {
      url: "http://127.0.0.1:8545",
      chainId: 2025,
      gasPrice: 1,
      accounts: {
        mnemonic: "test test test test test test test test test test test junk"
      }
    }
  },
  
  // Custom gas settings for minimal fees
  gasReporter: {
    enabled: true,
    currency: "USD",
    gasPrice: 1
  },
  
  // Path configurations
  paths: {
    sources: "./contracts",
    tests: "./test",
    cache: "./cache",
    artifacts: "./artifacts"
  }
};

module.exports = config;
