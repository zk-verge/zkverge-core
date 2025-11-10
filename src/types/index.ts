/**
 * Core types and interfaces for ZKVerge
 */

export enum ChainId {
  ETHEREUM = 1,
  ARBITRUM = 42161,
  POLYGON = 137,
  BASE = 8453,
  BSC = 56,
  SOLANA = 999, // Placeholder
}

export interface ChainConfig {
  chainId: ChainId;
  name: string;
  rpcUrl: string;
  isEVM: boolean;
  nativeCurrency: {
    name: string;
    symbol: string;
    decimals: number;
  };
}

export interface PaymentRoute {
  chainId: ChainId;
  intermediateAddress?: string;
  encryptedPayload: string;
  zkProof?: string;
}

export interface StealthPayment {
  id: string;
  sender: string;
  recipient: string;
  amount: string;
  tokenAddress?: string; // undefined for native token
  routes: PaymentRoute[];
  timestamp: number;
  status: PaymentStatus;
}

export enum PaymentStatus {
  PENDING = 'pending',
  ROUTING = 'routing',
  SETTLED = 'settled',
  FAILED = 'failed',
}

export interface ZKReceipt {
  receiptId: string;
  paymentId: string;
  proof: string;
  publicInputs: string[];
  timestamp: number;
  metadata?: ReceiptMetadata;
}

export interface ReceiptMetadata {
  purpose?: string;
  regulatoryFlags?: string[];
  zkIdBinding?: string;
}

export interface VergeVaultEntry {
  id: string;
  encryptedHash: string;
  ipfsCID?: string;
  timestamp: number;
  paymentId: string;
  proofKeys?: string[];
}

export interface BatchSettlement {
  batchId: string;
  transactions: StealthPayment[];
  zkProof: string;
  publicInputs: string[];
  timestamp: number;
  status: BatchStatus;
}

export enum BatchStatus {
  PENDING = 'pending',
  PROVING = 'proving',
  VERIFIED = 'verified',
  SETTLED = 'settled',
}

export interface X402Payment {
  version: string;
  paymentId: string;
  from: string;
  to: string;
  amount: string;
  token: string;
  chainId: ChainId;
  metadata?: Record<string, unknown>;
}

export interface RoutingOptions {
  maxHops?: number;
  preferLowFees?: boolean;
  requirePrivacy?: boolean;
  allowedChains?: ChainId[];
}

export interface ZKProof {
  proof: string;
  publicSignals: string[];
  circuitId: string;
}

