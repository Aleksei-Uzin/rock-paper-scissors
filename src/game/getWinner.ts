import type { GameResult, Item } from '../types'

interface GetWinnerParams {
  items: Item[]
  playerItemId: string
  computerItemId: string
}

function getNameIndex(items: readonly Item[], id: string): number {
  for (let i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return i
    }
  }

  throw new Error(`Index not found for the ${id}`)
}

export function getWinner({ items, playerItemId, computerItemId }: GetWinnerParams): GameResult {
  const playerIndex = getNameIndex(items, playerItemId)
  const computerIndex = getNameIndex(items, computerItemId)

  if (playerIndex === computerIndex) {
    return 'draw'
  }

  const playerDistance = (playerIndex - computerIndex + items.length) % items.length
  const computerDistance = (computerIndex - playerIndex + items.length) % items.length

  if (playerDistance === computerDistance) {
    return 'draw'
  }

  return playerDistance < computerDistance ? 'player' : 'computer'
}
