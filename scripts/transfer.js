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
  
  console.log(`\n📤 Sending ${ethers.formatEther(amount)} ETH...`);
  
  const tx = await sender.sendTransaction({
    to: receiver.address,
    value: amount
  });
  
  console.log("Transaction hash:", tx.hash);
  
  // Wait for confirmation
  console.log("⏳ Waiting for confirmation...");
  const receipt = await tx.wait();
  console.log("✅ Transaction confirmed in block:", receipt.blockNumber);
  
  // Check final balances
  const newSenderBalance = await ethers.provider.getBalance(sender.address);
  const newReceiverBalance = await ethers.provider.getBalance(receiver.address);
  
  console.log("\n💰 Final Balances:");
  console.log("Sender:", ethers.formatEther(newSenderBalance), "ETH");
  console.log("Receiver:", ethers.formatEther(newReceiverBalance), "ETH");
  
  console.log("\n🧾 Transaction Details:");
  console.log("Gas used:", receipt.gasUsed.toString());
  console.log("Gas price:", ethers.formatUnits(receipt.gasPrice || 0, "gwei"), "gwei");
  console.log("Transaction fee:", ethers.formatEther(receipt.gasUsed * (receipt.gasPrice || 0n)), "ETH");
}

main()
  .then(() => {
    console.log("\n🎉 Transfer completed successfully!");
    process.exit(0);
  })
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
