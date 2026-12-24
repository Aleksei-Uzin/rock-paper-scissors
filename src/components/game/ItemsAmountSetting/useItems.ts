import { faker } from '@faker-js/faker'
import { useGameContext } from '../../../context'
import { capitalize } from '../../../utils'
import { MIN_NUMBER_OF_ITEMS } from '../../../constants'

export function useItems() {
  const { state, dispatch } = useGameContext()
  const disabled = state.items.length <= MIN_NUMBER_OF_ITEMS

  const addItems = () => {
    const updatedItems = [
      ...state.items,
      { id: faker.string.uuid(), name: capitalize(faker.word.noun()) },
      { id: faker.string.uuid(), name: capitalize(faker.word.noun()) },
    ]

    dispatch({
      type: 'updateItems',
      payload: {
        updatedItems,
      },
    })
  }

  const removeItems = () => {
    if (state.items.length <= MIN_NUMBER_OF_ITEMS) {
      return
    }

    const updatedItems = state.items.slice(0, -2)

    dispatch({
      type: 'updateItems',
      payload: {
        updatedItems,
      },
    })
  }

  return { disabled, addItems, removeItems }
}
