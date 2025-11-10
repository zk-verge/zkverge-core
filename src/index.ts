/**
 * ZKVerge Core SDK
 * Main entry point for ZK-Powered Payment Privacy Hub
 */

// Core Components
export { ZKPaymentRouter } from './router/ZKPaymentRouter';
export { ZKReceiptEngine } from './receipt/ZKReceiptEngine';
export { VergeVault } from './vault/VergeVault';
export { VergeSyncLayer } from './sync/VergeSyncLayer';

// X402 Standard
export { X402Standard } from './x402';

// Types
export * from './types';

// Chain Configurations
export { CHAIN_CONFIGS, getChainConfig, getChainConfigByName } from './chains';

// Main SDK Class
import { ZKPaymentRouter } from './router/ZKPaymentRouter';
import { ZKReceiptEngine } from './receipt/ZKReceiptEngine';
import { VergeVault, VaultConfig } from './vault/VergeVault';
import { VergeSyncLayer, BatchConfig } from './sync/VergeSyncLayer';
import { CHAIN_CONFIGS } from './chains';
import { ChainConfig } from './types';

export interface ZKVergeConfig {
  chains?: ChainConfig[];
  vaultConfig?: VaultConfig;
  batchConfig?: BatchConfig;
}

/**
 * Main ZKVerge SDK class
 * Provides unified interface to all ZKVerge components
 */
export class ZKVerge {
  public router: ZKPaymentRouter;
  public receiptEngine: ZKReceiptEngine;
  public vault: VergeVault;
  public syncLayer: VergeSyncLayer;

  constructor(config?: ZKVergeConfig) {
    const chains = config?.chains || CHAIN_CONFIGS;

    this.router = new ZKPaymentRouter(chains);
    this.receiptEngine = new ZKReceiptEngine();
    this.vault = new VergeVault(config?.vaultConfig);
    this.syncLayer = new VergeSyncLayer(config?.batchConfig);
  }

  /**
   * Initialize ZKVerge with default configurations
   */
  static create(config?: ZKVergeConfig): ZKVerge {
    return new ZKVerge(config);
  }
}

// Default export
export default ZKVerge;

