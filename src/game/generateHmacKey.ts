export function generateHmacKey(): string {
  const keyBytes = crypto.getRandomValues(new Uint8Array(32))

  return Array.from(keyBytes, byte => byte.toString(16).padStart(2, '0')).join('')
}
