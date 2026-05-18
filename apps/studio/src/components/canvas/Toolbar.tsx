import React from 'react';
import { Check, Desktop, Laptop, Maximize, Mobile, Tablet, Warn } from '../../icons';
import { useStudioStore } from '../../store';
import type { Breakpoint } from '../../types';

const BP_ITEMS: { key: Breakpoint; label: string; Icon: React.ComponentType<{ size?: number }> }[] = [
  { key: 'sm', label: 'Mobile',  Icon: Mobile  },
  { key: 'md', label: 'Tablet',  Icon: Tablet  },
  { key: 'lg', label: 'Laptop',  Icon: Laptop  },
  { key: 'xl', label: 'Desktop', Icon: Desktop },
];

interface ToolbarProps {
  containerName: string;
}

export function CanvasToolbar({ containerName }: ToolbarProps) {
  const bp    = useStudioStore(s => s.bp);
  const setBp = useStudioStore(s => s.setBp);
  const config = useStudioStore(s => s.config);

  return (
    <div className="canvas-toolbar">
      <div className="breadcrumb">
        <span className="breadcrumb-item">{config.meta.name}</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-item">Pages</span>
        <span className="breadcrumb-sep">›</span>
        <span className="breadcrumb-item active">{containerName}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginLeft: 12 }}>
        <div className="status-flag ok"><Check size={10} />Schema valid</div>
        <div className="status-flag warn"><Warn size={10} />1 warning</div>
      </div>

      <div className="canvas-toolbar-spacer" />

      <div className="bp-switcher">
        {BP_ITEMS.map(({ key, label, Icon }) => (
          <button
            key={key}
            className={`bp-btn${bp === key ? ' active' : ''}`}
            onClick={() => setBp(key)}
            title={label}
          >
            <Icon size={13} />
          </button>
        ))}
      </div>

      <div className="zoom-pill">100%</div>
      <button className="btn icon-only" title="Maximize"><Maximize size={13} /></button>
    </div>
  );
}
