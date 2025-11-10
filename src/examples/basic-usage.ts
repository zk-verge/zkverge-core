/**
 * Basic Usage Example for ZKVerge Core SDK
 * 
 * This example demonstrates how to use the main components of ZKVerge
 * to route a stealth payment, generate receipts, and manage vault entries.
 */

import { ZKVerge, ChainId } from '../index';

async function main() {
  // Initialize ZKVerge with configuration
  const zkverge = ZKVerge.create({
    vaultConfig: {
      ipfsGateway: 'https://ipfs.io/ipfs/',
    },
    batchConfig: {
      maxBatchSize: 100,
      batchTimeout: 60000, // 1 minute
    },
  });

  // Example: Route a stealth payment
  const payment = await zkverge.router.routePayment(
    '0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb', // Sender address
    '0x8ba1f109551bD432803012645Hac136c22C177', // Recipient address
    '1000000000000000000', // 1 ETH in wei
    ChainId.ETHEREUM,
    ChainId.ARBITRUM,
    {
      maxHops: 3,
      preferLowFees: true,
      requirePrivacy: true,
    }
  );

  // Execute the payment
  await zkverge.router.executePayment(payment);

  // Generate a ZK receipt for compliance
  const receipt = await zkverge.receiptEngine.generateComplianceReceipt(
    payment,
    'zkid_12345', // zkID
    ['FATF', 'MiCA', 'AML'] // Regulatory flags
  );

  // Verify the receipt
  const isValid = await zkverge.receiptEngine.verifyReceipt(receipt);

  // Store receipt in VergeVault
  const vaultEntry = await zkverge.vault.storeReceipt(receipt);

  // Store payment metadata
  const metadataEntry = await zkverge.vault.storePaymentMetadata(payment, {
    invoiceId: 'INV-12345',
    description: 'Payment for services',
    merchant: 'Example Merchant',
  });

  // Add payment to batch for settlement
  await zkverge.syncLayer.addToBatch(payment);

  // Get batch metrics
  const metrics = zkverge.syncLayer.getThroughputMetrics();

  // Process batch manually (or wait for auto-processing)
  if (metrics.totalTransactions >= 10) {
    const batch = await zkverge.syncLayer.processBatch();
    return { payment, receipt, vaultEntry, metadataEntry, batch, isValid };
  }

  return { payment, receipt, vaultEntry, metadataEntry, isValid };
}

// Run the example
if (require.main === module) {
  main().catch((error) => {
    // Error handling
    throw error;
  });
}

export { main };

