import type { ITEMS } from '../constants'

export type ItemName = (typeof ITEMS)[number]['name']
export type Item = (typeof ITEMS)[number]

export interface PlayerInfo {
  item: Item
  score: number
}

export type PlayerType = 'player' | 'computer'

export type GameResult = 'player' | 'computer' | 'draw'
