import type { ITEMS } from '../constants'

export type Item = (typeof ITEMS)[number]

export interface PlayerInfo {
  item: Item | null
  score: number
}

export type GameResult = 'player' | 'computer' | 'draw'
