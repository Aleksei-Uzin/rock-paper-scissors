import { ItemsAmountSetting, SettingsOrder } from '../../game'
import { Box, Button, Header } from '../../shared'
import { joinClassNames } from '../../../utils'
import type { SettingsPanelProps } from './SettingsPanel.type'
import styles from './SettingsPanel.module.css'

export function SettingsPanel({ isOpen, onClose }: SettingsPanelProps) {
  const opendClassName = isOpen ? styles.panelOpened : ''
  const classNames = joinClassNames(styles.settingsPanel, opendClassName)

  return (
    <Box as="aside" className={classNames} id="settingsPanel">
      <Header className={styles.settingsHeader} headerText="Settings" type="h2">
        <Button className={styles.closeButton} onClick={onClose}>
          Close
        </Button>
      </Header>
      <ItemsAmountSetting />
      <SettingsOrder />
    </Box>
  )
}
