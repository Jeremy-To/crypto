const { ethers } = require("hardhat");

async function main() {
  console.log("🚀 Deploying SimpleStorage contract...");
  
  // Get the contract factory
  const SimpleStorage = await ethers.getContractFactory("SimpleStorage");
  
  // Deploy the contract
  const simpleStorage = await SimpleStorage.deploy();
  await simpleStorage.waitForDeployment();
  
  const address = await simpleStorage.getAddress();
  console.log("✅ SimpleStorage deployed to:", address);
  
  // Test the contract
  console.log("🧪 Testing contract functionality...");
  
  // Set a value
  const setTx = await simpleStorage.set(42);
  await setTx.wait();
  console.log("📝 Set value to 42");
  
  // Get the value
  const value = await simpleStorage.get();
  console.log("📖 Retrieved value:", value.toString());
  
  // Get owner
  const owner = await simpleStorage.getOwner();
  console.log("👤 Contract owner:", owner);
  
  console.log("✅ Contract deployment and testing completed!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ Error:", error);
    process.exit(1);
  });
