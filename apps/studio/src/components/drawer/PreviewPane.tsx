import React from 'react';
import type { Config } from '../../types';

export function PreviewPane({ config }: { config: Config }) {
  return (
    <div className="preview-pane">
      <div className="preview-browser-bar">
        <div className="preview-dots">
          <div className="preview-dot red" />
          <div className="preview-dot yellow" />
          <div className="preview-dot green" />
        </div>
        <div className="preview-url">/employees</div>
        <button className="btn icon-only" title="Refresh">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="23 4 23 10 17 10" />
            <polyline points="1 20 1 14 7 14" />
            <path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15" />
          </svg>
        </button>
      </div>
      <div className="preview-content">
        {config.containers.map(c => (
          <div key={c.name} style={{
            background: 'var(--panel)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: 12, marginBottom: 12,
          }}>
            <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--muted)', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {c.name}
            </div>
            {c.bins.slice(0, 2).map(b => (
              <div key={b.id} style={{
                height: 28, background: 'var(--panel-2)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-sm)', marginBottom: 6,
                display: 'flex', alignItems: 'center', paddingLeft: 8, fontSize: 11, color: 'var(--muted)',
              }}>
                {b.element.label ?? b.element.title ?? b.type}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
