import React, { useState } from 'react';
import { useDraggable } from '@dnd-kit/core';
import { PALETTE_GROUPS } from '../../data';
import { ICON_MAP, Search } from '../../icons';
import type { PaletteItem } from '../../types';

function PaletteCardIcon({ icon }: { icon: string }) {
  const Comp = ICON_MAP[icon.charAt(0).toUpperCase() + icon.slice(1)];
  if (Comp) return <Comp size={16} />;
  return <span style={{ fontSize: 12 }}>{icon[0]?.toUpperCase()}</span>;
}

function DraggablePaletteCard({ item }: { item: PaletteItem }) {
  const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
    id: `palette::${item.type}`,
    data: { source: 'palette', itemType: item.type, itemName: item.name },
  });

  return (
    <div
      ref={setNodeRef}
      className={`palette-card${isDragging ? ' dragging' : ''}`}
      title={item.name}
      style={{ opacity: isDragging ? 0.4 : 1, cursor: 'grab' }}
      {...listeners}
      {...attributes}
    >
      <span className="palette-card-icon"><PaletteCardIcon icon={item.icon} /></span>
      <span className="palette-card-name">{item.name}</span>
    </div>
  );
}

export function Palette() {
  const [query, setQuery] = useState('');

  const filtered = query.trim()
    ? PALETTE_GROUPS
        .map(g => ({
          ...g,
          items: g.items.filter(
            i => i.name.toLowerCase().includes(query.toLowerCase())
              || i.type.toLowerCase().includes(query.toLowerCase()),
          ),
        }))
        .filter(g => g.items.length > 0)
    : PALETTE_GROUPS;

  return (
    <div className="palette">
      <div className="palette-header">
        <div className="palette-title">Components</div>
        <label className="palette-search">
          <Search size={13} />
          <input
            type="text"
            placeholder="Search…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </label>
      </div>

      <div className="palette-body">
        {filtered.map(group => (
          <div key={group.title} className="palette-section">
            <div className="palette-section-title">{group.title}</div>
            <div className="palette-grid">
              {group.items.map(item => (
                <DraggablePaletteCard key={item.type} item={item} />
              ))}
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div style={{ padding: '24px 8px', textAlign: 'center', color: 'var(--muted)', fontSize: 12 }}>
            No components match "{query}"
          </div>
        )}
      </div>
    </div>
  );
}
