# 💰 How to Get ETH and Send Transactions

## 🎯 **You Already Have ETH!**

Your private blockchain comes with **20 pre-funded accounts**, each with **1000 ETH**!

## 🔑 **Getting ETH - Import Pre-funded Accounts**

### **Method 1: Import into MetaMask (Recommended)**

**Account #1 (Main Test Account)**
- **Address**: `0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266`
- **Private Key**: `0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80`
- **Balance**: 1000 ETH

**Account #2 (For Testing Transfers)**
- **Address**: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
- **Private Key**: `0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d`
- **Balance**: 1000 ETH

### **How to Import in MetaMask:**
1. Click the account icon (top right in MetaMask)
2. Select "Import Account"
3. Choose "Private Key"
4. Paste any private key from above
5. Click "Import"

## 💸 **Sending ETH**

### **Method 1: Using MetaMask (Easiest)**

1. **Select your imported account** in MetaMask
2. **Click "Send"**
3. **Enter recipient address** (use Account #2 address above to test)
4. **Enter amount** (e.g., 10 ETH)
5. **Click "Next"** then **"Confirm"**

**Transaction will be instant and cost almost nothing!**

### **Method 2: Using Hardhat Script**

Create a transfer script to send ETH programmatically:

```javascript
// scripts/transfer.js
const { ethers } = require("hardhat");

async function main() {
  // Get signers (accounts)
  const [sender, receiver] = await ethers.getSigners();
  
  console.log("🚀 Starting ETH transfer...");
  console.log("From:", sender.address);
  console.log("To:", receiver.address);
  
  // Check initial balances
  const senderBalance = await ethers.provider.getBalance(sender.address);
  const receiverBalance = await ethers.provider.getBalance(receiver.address);
  
  console.log("\n💰 Initial Balances:");
  console.log("Sender:", ethers.formatEther(senderBalance), "ETH");
  console.log("Receiver:", ethers.formatEther(receiverBalance), "ETH");
  
  // Send 10 ETH
  const amount = ethers.parseEther("10.0"); // 10 ETH
  
  const tx = await sender.sendTransaction({
    to: receiver.address,
    value: amount
  });
  
  console.log("\n📤 Transaction sent:", tx.hash);
  
  // Wait for confirmation
  await tx.wait();
  console.log("✅ Transaction confirmed!");
  
  // Check final balances
  const newSenderBalance = await ethers.provider.getBalance(sender.address);
  const newReceiverBalance = await ethers.provider.getBalance(receiver.address);
  
  console.log("\n💰 Final Balances:");
  console.log("Sender:", ethers.formatEther(newSenderBalance), "ETH");
  console.log("Receiver:", ethers.formatEther(newReceiverBalance), "ETH");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
```

Run with: `npx hardhat run scripts/transfer.js --network localhost`

## 🎮 **Quick Test Transaction**

### **Step-by-Step Test:**

1. **Import Account #1** into MetaMask using the private key above
2. **Send 50 ETH** to Account #2 address: `0x70997970C51812dc3A010C7d01b50e0d17dc79C8`
3. **Transaction should complete in seconds**
4. **Gas fee will be almost zero**

### **Expected Results:**
- **Transaction Time**: 1-2 seconds
- **Gas Cost**: ~0.000021 ETH (practically free)
- **Network**: Your private blockchain (Chain ID: 31337)

## 🔧 **Create New Accounts**

### **Method 1: MetaMask**
1. Click account icon → "Create Account"
2. This creates a new account with 0 ETH
3. Send ETH from your pre-funded accounts

### **Method 2: Programmatically**
```javascript
const { ethers } = require("ethers");

// Create random wallet
const wallet = ethers.Wallet.createRandom();
console.log("Address:", wallet.address);
console.log("Private Key:", wallet.privateKey);
```

## 🎁 **Faucet Function**

Want to give ETH to new addresses? Create this faucet script:

```javascript
// scripts/faucet.js
const { ethers } = require("hardhat");

async function main() {
  const [faucet] = await ethers.getSigners();
  
  // Address to fund
  const targetAddress = "0x742f0b6a1c74a1c7a50d6c5e3e9c5a9b9e5c8b9d"; // Replace with actual address
  const amount = ethers.parseEther("100.0"); // 100 ETH
  
  const tx = await faucet.sendTransaction({
    to: targetAddress,
    value: amount
  });
  
  await tx.wait();
  console.log(`✅ Sent ${ethers.formatEther(amount)} ETH to ${targetAddress}`);
}

main();
```

## 🎯 **Pro Tips**

1. **Transaction Speed**: Instant on your private network
2. **Gas Fees**: Practically free (1 wei gas price)
3. **Block Time**: New blocks every few seconds
4. **Unlimited ETH**: You control the faucet!
5. **Reset Network**: Restart Hardhat to reset all balances

Your private blockchain gives you unlimited ETH to experiment with! 🚀
