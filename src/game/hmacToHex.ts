export function hmacToHex(signature: ArrayBuffer): string {
  return Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, '0')).join('')
}
