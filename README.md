# OpsShield: Autonomous DevSecOps Platform 🛡️

![OpsShield](https://img.shields.io/badge/Status-Active-success) ![SLSA Level](https://img.shields.io/badge/SLSA-Level_3-blue) ![Runtime](https://img.shields.io/badge/Runtime-Falco_eBPF-orange)

## 1. What is OpsShield?
OpsShield is an autonomous, end-to-end DevSecOps platform that embeds deep security controls into every stage of the CI/CD pipeline. From the first line of code committed to the live production environment, OpsShield automatically scans, signs, verifies, and monitors your software artifacts. 

## 2. Why was it built?
The modern software supply chain is under constant attack. Traditional rule-based scanners and manual code reviews cannot keep pace with the speed of CI/CD. OpsShield was built to address:
* **Dependency Attacks:** Malicious packages introduced silently.
* **Build Artifact Tampering:** Ensuring the binary deployed is the exact one built.
* **Supply Chain Compromise:** Mitigating risks by adhering to the SLSA (Supply-chain Levels for Software Artifacts) framework.
* **Runtime Threats:** Catching zero-day exploits or anomalous behavior (like an unexpected shell opening inside a container) as they happen.

## 3. Who is it for?
* **DevOps Teams:** Needing automated pipelines without the friction of manual security gates.
* **Security Engineers:** Requiring an immutable audit trail and real-time threat intelligence.
* **Developers:** Benefiting from "shift-left" security, catching vulnerabilities early in the cycle.

## 4. Where does it run?
OpsShield is designed for modern cloud-native environments. The CI/CD components run in **GitHub Actions**, the central control API and Dashboard are containerized and orchestrated via **Kubernetes**, and runtime monitoring is handled at the node level using **eBPF**.

## 5. When does it act?
OpsShield acts continuously across the entire Software Development Life Cycle (SDLC):
* **Code/Build:** SAST, Secrets Scanning, and SCA (Trivy/Syft) during CI.
* **Release:** Keyless container signing (Cosign) and SBOM/SLSA Provenance generation.
* **Deploy:** Immutable anchoring of artifact hashes to a Blockchain Smart Contract.
* **Runtime:** Continuous eBPF-based syscall monitoring via Falco.

## 6. How does it work?
1. **The Pipeline (GitHub Actions):** Automates the building of images, runs security scans (Semgrep, Trufflehog, Trivy), generates SBOMs (Syft), and signs the artifact using keyless OIDC (Sigstore Cosign).
2. **The Control Plane (FastAPI):** A central Python API that ingests build reports, SBOM hashes, and runtime alerts, storing them in PostgreSQL.
3. **The Blockchain Registry (Hardhat/Solidity):** Creates an immutable, cryptographic proof of the artifact's existence and integrity.
4. **The Runtime Shield (Falco):** Runs as a DaemonSet in Kubernetes, monitoring kernel syscalls. If a container behaves maliciously, Falcosidekick forwards the alert to the FastAPI control plane.
5. **The Dashboard (Next.js):** A premium, glassmorphism-styled UI that fetches live data from the backend to visualize the security posture, active artifacts, and runtime threat intelligence.

## 7. Technology Stack

### Core Architecture
* **Frontend Dashboard:** Next.js 16, React 19, Tailwind CSS v4, Lucide Icons
* **Backend API:** Python 3.11, FastAPI, SQLAlchemy, PostgreSQL
* **Blockchain:** Solidity, Hardhat, Web3.py

### DevSecOps & Supply Chain
* **CI/CD:** GitHub Actions
* **SCA & SAST:** Trivy, Semgrep, Trufflehog
* **SBOM & Provenance:** Syft, SLSA GitHub Generator
* **Artifact Signing:** Sigstore (Cosign)
* **Registry:** GitHub Container Registry (GHCR)

### Infrastructure & Runtime Security
* **Orchestration:** Kubernetes (Local deployment via minikube/kind, Production via EKS/GKE)
* **Runtime Monitoring:** Falco (eBPF driver)
* **Alert Forwarding:** Falcosidekick

---

*This project was completed successfully as per the core development milestones, resulting in a fully functional, containerized, and secure OpsShield platform.*
