import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_health():
    try:
        response = requests.get(f"{BASE_URL}/")
        print(f"Health Check: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Health Check Failed: {e}")
        return False

def test_create_artifact():
    payload = {
        "image_hash": f"sha256:test_{int(time.time())}",
        "sbom_hash": "sha256:sbom_data_123",
        "builder_id": "github-actions-runner-01"
    }
    response = requests.post(f"{BASE_URL}/artifacts/", json=payload)
    if response.status_code == 200:
        print(f"Create Artifact Success: {response.json()}")
        return True
    else:
        print(f"Create Artifact Failed: {response.status_code} - {response.text}")
        return False

if __name__ == "__main__":
    print("Starting Smoke Tests...")
    if test_health():
        test_create_artifact()
    else:
        print("API is not reachable. Ensure it's running with 'uvicorn src.main:app --reload'")
