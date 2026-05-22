import * as Crypto from 'expo-crypto';

export async function hashPIN(pin: string): Promise<string> {
  const hash = await Crypto.digestStringAsync(
    Crypto.CryptoDigestAlgorithm.SHA256,
    pin
  );
  return hash;
}

export function generateMockHash(pin: string): string {
  // Mock hash for development - in production, hashPIN uses real SHA-256
  return `mock_hash_${pin}`;
}