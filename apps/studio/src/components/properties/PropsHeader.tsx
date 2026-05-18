import React from 'react';
import { ICON_MAP } from '../../icons';
import { TYPE_TO_ICON } from '../../data';
import type { Bin } from '../../types';

export function PropsHeader({ bin }: { bin: Bin }) {
  const iconName   = TYPE_TO_ICON[bin.type] ?? 'Empty';
  const Icon       = ICON_MAP[iconName];
  const displayName = bin.element.label ?? bin.element.title ?? bin.element.name ?? bin.type;

  return (
    <div className="props-header">
      <div className="props-icon">{Icon ? <Icon size={14} /> : null}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="props-name" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
            {displayName}
          </span>
          <span className="type-badge">{bin.type}</span>
        </div>
        <div className="props-id">{bin.id}</div>
      </div>
    </div>
  );
}
