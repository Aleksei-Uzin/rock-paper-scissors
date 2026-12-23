import { Button } from '../../shared/Button'
import { useGameContext } from '../../../hooks'
import type { OptionButtonProps } from './OptionButton.type'
import styles from './OptionButton.module.css'

export function OptionButton({ children, item, target }: OptionButtonProps) {
  const { dispatch } = useGameContext()

  const handleClick = () => {
    dispatch({
      type: 'setItem',
      payload: {
        newItem: item,
        target,
      },
    })
  }

  return (
    <Button className={styles.optionButton} onClick={handleClick}>
      {children}
    </Button>
  )
}
