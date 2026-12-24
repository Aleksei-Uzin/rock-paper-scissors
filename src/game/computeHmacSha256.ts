import type { Item } from '../types'

export async function computeHmac(keyText: string, computerItem: Item): Promise<ArrayBuffer> {
  const encoder = new TextEncoder()
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(keyText),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign'],
  )

  const message = encoder.encode(computerItem.id)
  return crypto.subtle.sign('HMAC', key, message)
}
