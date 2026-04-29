import { useId, useState } from 'react'
import styles from './Tabs.module.css'

export interface TabItem {
  id: string
  label: string
  panel: React.ReactNode
}

export interface TabsProps {
  items: TabItem[]
  defaultId?: string
  className?: string
}

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(' ')
}

export function Tabs({ items, defaultId, className }: TabsProps) {
  const baseId = useId()
  const initial = defaultId ?? items[0]?.id ?? ''
  const [active, setActive] = useState(initial)

  const activeItem = items.find((t) => t.id === active) ?? items[0]

  return (
    <div className={className}>
      <div className={styles.list} role="tablist" aria-label="Sections">
        {items.map((item) => {
          const selected = item.id === active
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`${baseId}-tab-${item.id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-panel-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className={cx(styles.tab, selected && styles.tabActive)}
              onClick={() => setActive(item.id)}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      {activeItem ? (
        <div
          className={styles.panel}
          role="tabpanel"
          id={`${baseId}-panel-${activeItem.id}`}
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
        >
          {activeItem.panel}
        </div>
      ) : null}
    </div>
  )
}
