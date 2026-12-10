import * as RToggle from '@radix-ui/react-toggle-group'
import clsx from 'clsx'
import { type Tone } from '../_shared/pouf/tone'
import { buttonClasses } from '../button/Button'
import { renderIcon } from '../_shared/pouf/Icon'
import type { IconLike } from '../_shared/pouf/Icon'

export interface ToggleOption {
  value: string
  label: string
  icon?: IconLike
}

interface ToggleGroupProps {
  value: string[]
  onChange: (value: string[]) => void
  options: ToggleOption[]
  label: string
  tone?: Tone
}

export function ToggleGroup({ value, onChange, options, label, tone = 'purple' }: ToggleGroupProps) {
  return (
    <RToggle.Root
      type="multiple"
      value={value}
      onValueChange={onChange}
      className="pouf-toggle inline-flex flex-wrap gap-(--s2)"
      aria-label={label}
    >
      {options.map((o) => (
        // Literal pouf-btn classes, like Segmented: an "on" item is pressed in
        // (pouf-toggle__item[data-state='on']), never merely re-coloured.
        <RToggle.Item
          key={o.value}
          value={o.value}
          className={clsx(buttonClasses({ size: 'sm', tone }), 'pouf-toggle__item data-[state=on]:[transform:translateY(2px)] data-[state=on]:cushion-control-active')}
        >
          {o.icon && renderIcon(o.icon, 'sm')}
          {o.label}
        </RToggle.Item>
      ))}
    </RToggle.Root>
  )
}
