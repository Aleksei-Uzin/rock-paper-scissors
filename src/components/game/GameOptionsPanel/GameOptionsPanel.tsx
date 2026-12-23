import { Box } from '../../shared/Box'
import { Header } from '../../shared/Header'
import { List } from '../../shared/List'
import { OptionButton } from '../OptionButton'
import { useGameContext } from '../../../hooks'
import styles from './GameOptionsPanel.module.css'

export function GameOptionsPanel() {
  const { state } = useGameContext()
  const items = state.items.map(item => (
    <List.Item key={item.id}>
      <OptionButton item={item} target="player">
        {item.name}
      </OptionButton>
    </List.Item>
  ))

  return (
    <Box as="section">
      <Header type="h2" headerText="Choose your move" />
      <List className={styles.gameItems}>{items}</List>
    </Box>
  )
}
