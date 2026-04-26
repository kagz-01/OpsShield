from web3 import Web3
from src.core.config import settings
import json

class BlockchainService:
    def __init__(self):
        # Default to local Hardhat node
        self.w3 = Web3(Web3.HTTPProvider("http://localhost:8545"))
        self.contract_address = None
        self.abi = None
        self.contract = None

    def load_contract(self, address: str, abi_path: str):
        self.contract_address = Web3.to_checksum_address(address)
        with open(abi_path, 'r') as f:
            artifact_json = json.load(f)
            self.abi = artifact_json['abi']
        
        self.contract = self.w3.eth.contract(address=self.contract_address, abi=self.abi)

    def register_artifact(self, image_hash: str, sbom_hash: str, builder_id: str, private_key: str):
        account = self.w3.eth.account.from_key(private_key)
        
        nonce = self.w3.eth.get_transaction_count(account.address)
        
        # Build transaction
        tx = self.contract.functions.registerArtifact(
            image_hash, 
            sbom_hash, 
            builder_id
        ).build_transaction({
            'chainId': 31337, # Hardhat local chainId
            'gas': 2000000,
            'gasPrice': self.w3.eth.gas_price,
            'nonce': nonce,
        })

        # Sign transaction
        signed_tx = self.w3.eth.account.sign_transaction(tx, private_key=private_key)
        
        # Send transaction
        tx_hash = self.w3.eth.send_raw_transaction(signed_tx.rawTransaction)
        
        # Wait for receipt
        tx_receipt = self.w3.eth.wait_for_transaction_receipt(tx_hash)
        return tx_receipt.transactionHash.hex()

    def get_artifact(self, image_hash: str):
        try:
            return self.contract.functions.getArtifact(image_hash).call()
        except Exception:
            return None

blockchain_service = BlockchainService()
