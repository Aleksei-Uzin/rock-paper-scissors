import type { Item } from '../types'

export function getRandomItem(items: readonly Item[]): Item {
  const randomValues = new Uint32Array(1)
  crypto.getRandomValues(randomValues)

  const value = randomValues[0]
  const item = items[value % items.length]

  return item
}
