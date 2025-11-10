# ZKVerge Core

<div align="center">

<img src="assets/logos.PNG" alt="ZKVerge Logo" width="200"/>

**ZK-Powered Payment Privacy Hub**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)

</div>

## Overview

**ZKVerge ($ZKVG)** is a **ZK-Powered Payment Privacy Hub** that redefines how users and organizations transact across blockchains. It enables **stealth, non-traceable multi-chain payments** powered by **Zero-Knowledge (ZK) cryptography** and the **X402 payment standard**.

ZKVerge introduces a **zkPayment router** that operates as a decentralized privacy layer between different blockchain ecosystems, allowing users to execute **completely private cross-chain transactions** where no third party — not even validators or routing nodes — can trace sender, recipient, or transaction details.

## Key Features

### 🔐 Absolute Privacy
- **Stealth Routing**: Payments are broken down into zero-knowledge-verified routes across different chains, completely obfuscating sender, receiver, and transaction amount
- **End-to-End Encryption**: All routing messages are wrapped in multi-layer ZK encryption
- **Zero Metadata Leakage**: Even intermediate validators only handle encrypted payloads

### ✅ Optional Compliance
- **ZK Receipts**: Generate cryptographic receipts that prove transaction validity without revealing private data
- **Selective Disclosure**: Prove specific attributes to auditors or regulators without exposing sensitive information
- **Regulatory Integration**: Designed to meet FATF Travel Rule, MiCA, and AML requirements

### 🌐 Multi-Chain Interoperability
- **X402 Standard**: Universal payment protocol for seamless cross-chain transactions
- **Multi-Chain Support**: Ethereum, Arbitrum, Polygon, Base, BSC, and more
- **Adaptive Routing**: AI-assisted optimal path calculation for lower fees and higher privacy

### ⚡ Scalable Infrastructure
- **zkRollup Batching**: Process thousands of stealth transactions per second
- **Cross-Chain Atomicity**: Ensures all multi-chain transactions complete fully or fail gracefully
- **VergeSync Layer**: High-throughput settlement engine with batch verification

## Installation

```bash
# Using bun (recommended)
bun add @zkverge/core

# Using npm
npm install @zkverge/core

# Using yarn
yarn add @zkverge/core
```

## Quick Start

```typescript
import { ZKVerge, ChainId } from '@zkverge/core';

// Initialize ZKVerge
const zkverge = ZKVerge.create({
  vaultConfig: {
    ipfsGateway: 'https://ipfs.io/ipfs/',
  },
  batchConfig: {
    maxBatchSize: 100,
    batchTimeout: 60000,
  },
});

// Route a stealth payment
const payment = await zkverge.router.routePayment(
  '0xSenderAddress',
  '0xRecipientAddress',
  '1000000000000000000', // 1 ETH in wei
  ChainId.ETHEREUM,
  ChainId.ARBITRUM
);

// Execute the payment
await zkverge.router.executePayment(payment);

// Generate a ZK receipt for compliance
const receipt = await zkverge.receiptEngine.generateReceipt(payment, {
  purpose: 'compliance',
  regulatoryFlags: ['AML', 'KYC'],
});

// Store receipt in VergeVault
await zkverge.vault.storeReceipt(receipt);

// Add to batch for settlement
await zkverge.syncLayer.addToBatch(payment);
```

## Core Components

### 1. ZKPayment Router

The **zkPayment Router** handles stealth routing of payments across multiple blockchains.

```typescript
import { ZKPaymentRouter, CHAIN_CONFIGS } from '@zkverge/core';

const router = new ZKPaymentRouter(CHAIN_CONFIGS);

// Route payment with custom options
const payment = await router.routePayment(
  from,
  to,
  amount,
  sourceChain,
  destinationChain,
  {
    maxHops: 3,
    preferLowFees: true,
    requirePrivacy: true,
  }
);

// Execute payment
await router.executePayment(payment);
```

**Key Capabilities:**
- Stealth routing with zero-knowledge verification
- Multi-chain compatibility via X402 standard
- Adaptive routing intelligence
- End-to-end encryption

### 2. ZKReceipt Engine

The **zkReceipt Engine** generates zero-knowledge receipts for compliance without compromising privacy.

```typescript
import { ZKReceiptEngine } from '@zkverge/core';

const receiptEngine = new ZKReceiptEngine();

// Generate proof-of-payment receipt
const receipt = await receiptEngine.generateProofOfPayment(
  payment,
  recipientAddress
);

// Generate compliance receipt with zkID binding
const complianceReceipt = await receiptEngine.generateComplianceReceipt(
  payment,
  zkId,
  ['FATF', 'MiCA', 'AML']
);

// Verify receipt
const isValid = await receiptEngine.verifyReceipt(receipt);

// Selective disclosure
const partialReceipt = await receiptEngine.selectiveDisclosure(receipt, [
  'amount',
  'timestamp',
]);
```

**Key Capabilities:**
- Selective disclosure of transaction attributes
- Proof-of-payment for merchants and enterprises
- ZK identity binding
- Regulatory compliance integration

### 3. VergeVault

**VergeVault** is a cryptographically sealed enclave for managing payment metadata and proofs.

```typescript
import { VergeVault } from '@zkverge/core';

const vault = new VergeVault({
  ipfsGateway: 'https://ipfs.io/ipfs/',
  encryptionKey: 'your-encryption-key',
});

// Store payment metadata
const entry = await vault.storePaymentMetadata(payment, {
  invoiceId: 'INV-123',
  description: 'Payment for services',
});

// Store ZK receipt
const receiptEntry = await vault.storeReceipt(receipt);

// Retrieve entry
const retrieved = await vault.getEntryByPaymentId(payment.id);

// Reconstruct proof with authorization
const reconstructed = await vault.reconstructProof(
  entry.id,
  authorizationKey
);
```

**Key Capabilities:**
- Encrypted metadata storage on IPFS/Filecoin
- Zero-access architecture
- Proof reconstruction
- Off-chain privacy layer

### 4. VergeSync Layer

The **VergeSync Layer** provides zkRollup-based batch settlement for high throughput.

```typescript
import { VergeSyncLayer } from '@zkverge/core';

const syncLayer = new VergeSyncLayer({
  maxBatchSize: 100,
  batchTimeout: 60000,
});

// Add payment to batch
await syncLayer.addToBatch(payment);

// Process batch manually
const batch = await syncLayer.processBatch();

// Get batch status
const status = syncLayer.getBatchStatus(batch.batchId);

// Get throughput metrics
const metrics = syncLayer.getThroughputMetrics();
```

**Key Capabilities:**
- Batch verification with zkRollup
- Cross-chain atomicity
- Zero-knowledge settlement proofs
- High-throughput scaling (1000+ TPS)

### 5. X402 Payment Standard

The **X402 Standard** provides universal payment protocol for multi-chain interoperability.

```typescript
import { X402Standard, ChainId } from '@zkverge/core';

const x402 = new X402Standard();

// Create X402 payment
const payment = x402.createPayment(
  from,
  to,
  amount,
  tokenAddress,
  ChainId.ETHEREUM,
  { invoiceId: 'INV-123' }
);

// Validate payment
const isValid = x402.validatePayment(payment);

// Serialize/deserialize
const serialized = x402.serialize(payment);
const deserialized = x402.deserialize(serialized);
```

## Supported Chains

- **Ethereum** (Chain ID: 1)
- **Arbitrum** (Chain ID: 42161)
- **Polygon** (Chain ID: 137)
- **Base** (Chain ID: 8453)
- **BNB Smart Chain** (Chain ID: 56)

## Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    ZKVerge Core SDK                      │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Router     │  │   Receipt    │  │    Vault     │  │
│  │              │  │   Engine     │  │              │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                           │
│  ┌──────────────┐  ┌──────────────┐                     │
│  │  VergeSync   │  │   X402       │                     │
│  │    Layer     │  │  Standard    │                     │
│  └──────────────┘  └──────────────┘                     │
│                                                           │
└─────────────────────────────────────────────────────────┘
                        │
                        ▼
        ┌───────────────────────────────┐
        │   Multi-Chain Blockchains     │
        │  (Ethereum, Arbitrum, etc.)   │
        └───────────────────────────────┘
```

## Development

### Prerequisites

- Node.js >= 18.0.0
- Bun (recommended) or npm/yarn
- TypeScript 5.3+

### Setup

```bash
# Clone the repository
git clone https://github.com/zk-verge/zk-verge-core.git
cd zk-verge-core

# Install dependencies
bun install

# Build the project
bun run build

# Run tests
bun test

# Run in development mode
bun run dev
```

### Project Structure

```
zk-verge-core/
├── src/
│   ├── chains/          # Chain configurations
│   ├── receipt/         # ZKReceipt Engine
│   ├── router/          # ZKPayment Router
│   ├── sync/            # VergeSync Layer
│   ├── types/           # TypeScript types
│   ├── vault/           # VergeVault
│   ├── x402/            # X402 Standard
│   └── index.ts         # Main entry point
├── docs/                # Documentation
├── package.json
├── tsconfig.json
└── README.md
```

## Roadmap

### Phase 1 — Foundation Layer ✅
- [x] zkPayment Router v1 with X402 standard
- [x] Base zkSNARK circuits interfaces
- [x] Developer SDK (v1)
- [ ] Testnet prototype (Ethereum & Arbitrum)
- [ ] Security and audit assessments

### Phase 2 — zkReceipt & VergeVault Integration
- [x] zkReceipt Engine
- [x] VergeVault implementation
- [ ] ZK proof validation interface
- [ ] Expand to Polygon, Base, and BSC
- [ ] Testnet-to-mainnet transition

### Phase 3 — Ecosystem Expansion
- [ ] $ZKVG Token integration
- [ ] zkRollup-based VergeSync Layer (full implementation)
- [ ] zkID system integration
- [ ] Programmable Compliance Layer
- [ ] ZKDAO governance

### Phase 4 — Mainnet & Enterprise
- [ ] ZKVerge Mainnet (v1)
- [ ] Enterprise API suite
- [ ] Regulatory SDKs (FATF, MiCA, Travel Rule)
- [ ] Multi-signature ZK attestations

## Security

ZKVerge is built with security and privacy as core principles. However, this is early-stage software and should be used with caution in production environments.

**Important Notes:**
- This is a reference implementation
- ZK proof generation/verification uses placeholder implementations
- Production deployments require proper ZK circuit implementations
- Always conduct security audits before mainnet deployment

## Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Resources

- [Documentation](docs/gitbook.md)
- [Website](https://zkverge.io)
- [Twitter](https://x.com/ZKVerge)

## Support

For support, email support@zkverge.com or join our [Discord community](https://discord.gg/zkverge).

---

<div align="center">

**Built with ❤️ by the ZKVerge Team**

*Privacy. Compliance. Freedom.*

</div>

