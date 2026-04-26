import hardhat from "hardhat";
const { ethers } = hardhat;

async function main() {
  console.log("Deploying ArtifactRegistry...");

  const ArtifactRegistry = await ethers.getContractFactory("ArtifactRegistry");
  const registry = await ArtifactRegistry.deploy();

  await registry.waitForDeployment();

  const address = await registry.getAddress();
  console.log(`ArtifactRegistry deployed to: ${address}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
