import { Box, Header, Button, List } from '../../shared'
import { MIN_NUMBER_OF_ITEMS } from '../../../constants'
import { useItems } from './useItems'
import styles from './ItemsAmountSetting.module.css'

export function ItemsAmountSetting() {
  const { disabled, addItems, removeItems } = useItems()

  return (
    <Box as="section">
      <Header type="h3" headerText={`Number of moves (odd ≥ ${MIN_NUMBER_OF_ITEMS})`}></Header>
      <List className={styles.amountButtonList}>
        <List.Item>
          <Button className={styles.amountButton} disabled={disabled} onClick={removeItems}>
            -2
          </Button>
        </List.Item>
        <List.Item>
          <Button className={styles.amountButton} onClick={addItems}>
            +2
          </Button>
        </List.Item>
      </List>
    </Box>
  )
}
