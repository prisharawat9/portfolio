import { useState } from 'react';
import { FolderOpen, MoveUpRight } from 'lucide-react';

export default function FolderFloat({
  items = [],
  label = 'Projects',
  sublabel,
  trigger = 'hover',
  closeOnSelect = true,
  physics = true,
  drift = 0.5,
  folderColor = '#303034',
  frontColor = '#414145',
  paperColor = '#f5f5f5',
  itemColor = '#f5f5f5',
  itemTextColor = '#18181b',
  labelColor = '#f5f5f5',
  width = 240,
  height = 156,
  radius = 14,
  onSelect,
}) {
  const [open, setOpen] = useState(false);
  const canHover = trigger === 'hover';

  return (
    <div
      className={`folder-float${open ? ' is-open' : ''}${physics ? ' has-physics' : ''}`}
      style={{ '--folder-width': `${width}px`, '--folder-height': `${height}px`, '--folder-radius': `${radius}px`, '--folder-back': folderColor, '--folder-front': frontColor, '--folder-paper': paperColor, '--folder-item-color': itemColor, '--folder-item-text': itemTextColor, '--folder-label': labelColor, '--folder-drift': `${drift}s` }}
      onPointerEnter={canHover ? (event) => { if (event.pointerType !== 'touch') setOpen(true); } : undefined}
      onPointerLeave={canHover ? (event) => { if (event.pointerType !== 'touch') setOpen(false); } : undefined}
      onFocus={() => setOpen(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    >
      <div className="folder-float-paper-stack" aria-hidden={!open}>
        {items.map((item, index) => (
          <button
            type="button"
            className="folder-float-paper"
            key={item}
            tabIndex={open ? 0 : -1}
            style={{ '--paper-index': index }}
            onClick={() => {
              onSelect?.(item, index);
              if (closeOnSelect) setOpen(false);
            }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>{item}<MoveUpRight size={13} aria-hidden="true" />
          </button>
        ))}
      </div>
      <button
        type="button"
        className="folder-float-trigger"
        aria-expanded={open}
        aria-label={`${label}, ${sublabel ?? `${items.length} items`}. ${open ? 'Folder open' : 'Open folder'}`}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="folder-float-tab" />
        <span className="folder-float-face">
          <span className="folder-float-icon"><FolderOpen size={19} strokeWidth={1.5} /></span>
          <span className="folder-float-copy"><strong>{label}</strong><small>{sublabel ?? `${items.length} items`}</small></span>
          <span className="folder-float-open-label">{open ? 'CLOSE' : 'OPEN'} <i>↗</i></span>
        </span>
      </button>
      <p className="folder-float-hint">Hover or tap to explore</p>
    </div>
  );
}
