import { expect } from "chai";
import hardhat from "hardhat";
const { ethers } = hardhat;

describe("ArtifactRegistry", function () {
  let registry;
  let owner;
  let addr1;

  beforeEach(async function () {
    [owner, addr1] = await ethers.getSigners();
    const ArtifactRegistry = await ethers.getContractFactory("ArtifactRegistry");
    registry = await ArtifactRegistry.deploy();
  });

  it("Should register a new artifact successfully", async function () {
    const imageHash = "sha256:1234567890abcdef";
    const sbomHash = "sha256:abcdef1234567890";
    const builderId = "https://github.com/kagz03/opsshield";

    await expect(registry.registerArtifact(imageHash, sbomHash, builderId))
      .to.emit(registry, "ArtifactRegistered")
      .withArgs(imageHash, builderId, (await ethers.provider.getBlock("latest")).timestamp + 1);

    const artifact = await registry.getArtifact(imageHash);
    expect(artifact[0]).to.equal(imageHash);
    expect(artifact[1]).to.equal(sbomHash);
    expect(artifact[2]).to.equal(builderId);
    expect(artifact[4]).to.equal(true); // isValid
  });

  it("Should not allow non-owners to register", async function () {
    await expect(
      registry.connect(addr1).registerArtifact("hash", "sbom", "builder")
    ).to.be.revertedWith("Not authorized");
  });

  it("Should allow owner to revoke an artifact", async function () {
    const imageHash = "sha256:12345";
    await registry.registerArtifact(imageHash, "sbom", "builder");
    
    await expect(registry.revokeArtifact(imageHash))
      .to.emit(registry, "ArtifactRevoked");

    const artifact = await registry.getArtifact(imageHash);
    expect(artifact[4]).to.equal(false);
  });
});
