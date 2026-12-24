import { Box, Header, List } from '../../shared'
import { useGameContext } from '../../../context'
import styles from './SettingsOrder.module.css'

export function SettingsOrder() {
  const { state, dispatch } = useGameContext()

  const handleDrop = (event: React.DragEvent<HTMLLIElement>, ind: number) => {
    event.preventDefault()

    const sourceId = event.dataTransfer.getData('text')
    const sourceIndex = state.items.findIndex(source => source.id === sourceId)

    if (sourceIndex === -1) {
      console.warn(`Invalid sourceId: ${sourceId}`)
      return
    }

    const updatedItems = [...state.items]
    const [item] = updatedItems.splice(sourceIndex, 1)
    updatedItems.splice(ind, 0, item)

    dispatch({
      type: 'updateItems',
      payload: {
        updatedItems,
      },
    })
  }

  const items = state.items.map((item, ind) => (
    <List.Item
      key={item.id}
      className={styles.orderItem}
      draggable
      onDragStart={event => {
        event.dataTransfer.setData('text', item.id)
        event.dataTransfer.effectAllowed = 'move'
      }}
      onDragOver={event => {
        event.preventDefault()
        event.dataTransfer.dropEffect = 'move'
      }}
      onDrop={event => handleDrop(event, ind)}
    >
      {item.name}
    </List.Item>
  ))

  return (
    <Box as="section">
      <Header headerText="Moves and order" type="h3" />
      <List className={styles.settingsListItems}>{items}</List>
    </Box>
  )
}
