const { ethers } = require("hardhat");

async function main() {
  const [faucet] = await ethers.getSigners();
  
  console.log("🚰 ETH Faucet - Free ETH for testing!");
  console.log("Faucet address:", faucet.address);
  
  // Address to fund (replace with target address)
  const targetAddress = process.argv[2];
  
  if (!targetAddress) {
    console.log("❌ Please provide an address:");
    console.log("Usage: npx hardhat run scripts/faucet.js --network localhost 0xYourAddressHere");
    return;
  }
  
  // Validate address
  if (!ethers.isAddress(targetAddress)) {
    console.log("❌ Invalid Ethereum address");
    return;
  }
  
  const amount = ethers.parseEther("100.0"); // 100 ETH
  
  console.log(`\n📤 Sending ${ethers.formatEther(amount)} ETH to ${targetAddress}...`);
  
  // Check faucet balance
  const faucetBalance = await ethers.provider.getBalance(faucet.address);
  console.log("Faucet balance:", ethers.formatEther(faucetBalance), "ETH");
  
  if (faucetBalance < amount) {
    console.log("❌ Insufficient faucet balance");
    return;
  }
  
  // Check target balance before
  const beforeBalance = await ethers.provider.getBalance(targetAddress);
  console.log("Target balance before:", ethers.formatEther(beforeBalance), "ETH");
  
  // Send transaction
  const tx = await faucet.sendTransaction({
    to: targetAddress,
    value: amount
  });
  
  console.log("Transaction hash:", tx.hash);
  console.log("⏳ Waiting for confirmation...");
  
  const receipt = await tx.wait();
  console.log("✅ Transaction confirmed!");
  
  // Check target balance after
  const afterBalance = await ethers.provider.getBalance(targetAddress);
  console.log("Target balance after:", ethers.formatEther(afterBalance), "ETH");
  
  console.log(`\n🎉 Successfully sent ${ethers.formatEther(amount)} ETH!`);
  console.log("Gas used:", receipt.gasUsed.toString());
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
