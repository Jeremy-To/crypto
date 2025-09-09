# MetaMask Connection Guide for Private Blockchain

## 🦊 Network Configuration

### Add Custom Network in MetaMask:
```
Network Name: Private Blockchain BCN
New RPC URL: http://localhost:8545
Chain ID: 2025
Currency Symbol: ETH
Block Explorer URL: (leave empty)
```

## 💰 Pre-funded Test Accounts

### Account #0 (Main Test Account)
- **Address**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- **Private Key**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- **Balance**: 1000 ETH

### Account #1 (Secondary Test Account)
- **Address**: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- **Private Key**: `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`
- **Balance**: 1000 ETH

### Account #2 (Third Test Account)
- **Address**: `0x3C44CdDdB6a900fa2b585dd299e03d12FA4293BC`
- **Private Key**: `0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a`
- **Balance**: 1000 ETH

## 🚀 Quick Setup Steps

1. **Start your blockchain** (already running):
   ```bash
   npm run hardhat
   ```

2. **Add network to MetaMask** using the configuration above

3. **Import test account** using any private key from the list

4. **Verify connection** by checking your balance (should show 1000 ETH)

## 🧪 Test Transaction

Once connected, you can:
- Send ETH between accounts (gas fees will be practically free)
- Deploy smart contracts
- Interact with DApps

## ⚠️ Security Warning

**NEVER** use these private keys on mainnet or any live network! They are publicly known test keys. Any funds sent to these addresses on real networks will be lost.

## 🔧 Troubleshooting

- **Can't connect?** Make sure your blockchain is running at `http://localhost:8545`
- **Wrong balance?** Verify you're on the correct network (Chain ID: 2025)
- **Transaction fails?** Check that you have enough ETH for gas (though it's very cheap)

## 📱 Alternative: Mobile MetaMask

For mobile MetaMask, you'll need to:
1. Expose your local server to your network
2. Use your computer's IP address instead of localhost
3. Make sure firewall allows connections
