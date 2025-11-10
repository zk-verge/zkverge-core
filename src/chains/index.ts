/**
 * Chain configurations for supported blockchains
 */

import { ChainConfig, ChainId } from '../types';

export const CHAIN_CONFIGS: ChainConfig[] = [
  {
    chainId: ChainId.ETHEREUM,
    name: 'Ethereum',
    rpcUrl: 'https://eth.llamarpc.com',
    isEVM: true,
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  {
    chainId: ChainId.ARBITRUM,
    name: 'Arbitrum One',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    isEVM: true,
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  {
    chainId: ChainId.POLYGON,
    name: 'Polygon',
    rpcUrl: 'https://polygon-rpc.com',
    isEVM: true,
    nativeCurrency: {
      name: 'MATIC',
      symbol: 'MATIC',
      decimals: 18,
    },
  },
  {
    chainId: ChainId.BASE,
    name: 'Base',
    rpcUrl: 'https://mainnet.base.org',
    isEVM: true,
    nativeCurrency: {
      name: 'Ether',
      symbol: 'ETH',
      decimals: 18,
    },
  },
  {
    chainId: ChainId.BSC,
    name: 'BNB Smart Chain',
    rpcUrl: 'https://bsc-dataseed.binance.org',
    isEVM: true,
    nativeCurrency: {
      name: 'BNB',
      symbol: 'BNB',
      decimals: 18,
    },
  },
];

export function getChainConfig(chainId: ChainId): ChainConfig | undefined {
  return CHAIN_CONFIGS.find((config) => config.chainId === chainId);
}

export function getChainConfigByName(name: string): ChainConfig | undefined {
  return CHAIN_CONFIGS.find(
    (config) => config.name.toLowerCase() === name.toLowerCase()
  );
}

