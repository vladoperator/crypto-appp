import { generateMnemonic, mnemonicToSeedSync, validateMnemonic } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english.js';
import { HDKey } from '@scure/bip32';
import { mnemonicToAccount } from 'viem/accounts';
import { Keypair } from '@solana/web3.js';
import { derivePath } from 'ed25519-hd-key';
import bs58 from 'bs58';
import '../polyfills';

/**
  Multichain Wallet Derivation Engine
  Derives EVM and Solana keys from a single 12-word BIP-39 mnemonic phrase.
 */

// Derivation Paths
export const DERIVATION_PATHS = {
  EVM: "m/44'/60'/0'/0/0",
  SOLANA: "m/44'/501'/0'/0'"
};

export const walletEngine = {
  /**
   * Generate a fresh 12-word BIP-39 mnemonic phrase
   */
  createNewMnemonic() {
    return generateMnemonic(wordlist, 128); // 128 bits = 12 words
  },

  /**
   * Validate a BIP-39 mnemonic phrase
   */
  isValidMnemonic(phrase) {
    if (!phrase) return false;
    const cleanPhrase = phrase.trim().toLowerCase();
    return validateMnemonic(cleanPhrase, wordlist);
  },

  /**
   * Derive EVM Wallet (Ethereum, Polygon, Arbitrum)
   * Derivation Path: m/44'/60'/0'/0/0
   */
  deriveEVMWallet(mnemonic) {
    const cleanMnemonic = mnemonic.trim().toLowerCase();
    const account = mnemonicToAccount(cleanMnemonic, {
      path: DERIVATION_PATHS.EVM
    });

    return {
      address: account.address,
      publicKey: account.publicKey,
      privateKey: account.getPrivateKey(),
      account
    };
  },

  /**
   * Derive Solana Wallet
   * Derivation Path: m/44'/501'/0'/0'
   */
  deriveSolanaWallet(mnemonic) {
    const cleanMnemonic = mnemonic.trim().toLowerCase();
    const seed = mnemonicToSeedSync(cleanMnemonic);
    
    // Derive keypair via ed25519-hd-key using SLIP-0010 / BIP-44 path
    const derivedSeed = derivePath(DERIVATION_PATHS.SOLANA, seed.toString('hex')).key;
    const keypair = Keypair.fromSeed(derivedSeed);

    return {
      address: keypair.publicKey.toBase58(),
      publicKey: keypair.publicKey.toBase58(),
      secretKey: keypair.secretKey,
      secretKeyBase58: bs58.encode(keypair.secretKey),
      keypair
    };
  },

  /**
   * Derive all multichain accounts from single seed
   */
  deriveAllChains(mnemonic) {
    if (!this.isValidMnemonic(mnemonic)) {
      throw new Error('Invalid BIP-39 Mnemonic Phrase');
    }

    const evm = this.deriveEVMWallet(mnemonic);
    const solana = this.deriveSolanaWallet(mnemonic);

    return {
      mnemonic: mnemonic.trim().toLowerCase(),
      addresses: {
        ethereum: evm.address,
        polygon: evm.address,
        arbitrum: evm.address,
        solana: solana.address
      },
      keys: {
        evmPrivateKey: evm.privateKey,
        solanaSecretKey: solana.secretKeyBase58
      }
    };
  }
};

export default walletEngine;
