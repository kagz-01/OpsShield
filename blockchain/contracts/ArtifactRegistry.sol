// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract ArtifactRegistry {
    struct Artifact {
        string imageHash;     // SHA-256 of the Docker image
        string sbomHash;      // SHA-256 of the SBOM
        string builderId;     // GitHub Actions OIDC identity or runner ID
        uint256 timestamp;    // Block timestamp when registered
        bool isValid;         // Can be revoked
    }

    // Mapping from image hash to Artifact details
    mapping(string => Artifact) public artifacts;

    // Events for indexing
    event ArtifactRegistered(string indexed imageHash, string builderId, uint256 timestamp);
    event ArtifactRevoked(string indexed imageHash, uint256 timestamp);

    address public owner;

    modifier onlyOwner() {
        require(msg.sender == owner, "Not authorized");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    function registerArtifact(string memory _imageHash, string memory _sbomHash, string memory _builderId) public onlyOwner {
        require(!artifacts[_imageHash].isValid, "Artifact already registered");
        require(bytes(_imageHash).length > 0, "Empty image hash");

        artifacts[_imageHash] = Artifact({
            imageHash: _imageHash,
            sbomHash: _sbomHash,
            builderId: _builderId,
            timestamp: block.timestamp,
            isValid: true
        });

        emit ArtifactRegistered(_imageHash, _builderId, block.timestamp);
    }

    function revokeArtifact(string memory _imageHash) public onlyOwner {
        require(artifacts[_imageHash].isValid, "Artifact not found or already revoked");
        artifacts[_imageHash].isValid = false;
        
        emit ArtifactRevoked(_imageHash, block.timestamp);
    }

    function getArtifact(string memory _imageHash) public view returns (string memory, string memory, string memory, uint256, bool) {
        Artifact memory a = artifacts[_imageHash];
        return (a.imageHash, a.sbomHash, a.builderId, a.timestamp, a.isValid);
    }
}
