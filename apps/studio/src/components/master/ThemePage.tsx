import React from 'react';
import { Theme } from '../../icons';
import { THEMES } from '../../data';
import { useStudioStore } from '../../store';

export function ThemePage() {
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);

  const currentAccent = config.theme.accentColor;
  const currentRadius = config.theme.radius;

  function applyTheme(accent: string) {
    setConfig({ ...config, theme: { ...config.theme, accentColor: accent } });
  }

  function applyRadius(radius: string) {
    setConfig({ ...config, theme: { ...config.theme, radius } });
  }

  return (
    <div style={{ flex: 1, background: 'var(--bg)', overflow: 'auto' }}>
      <div className="pages-list-header">
        <Theme size={20} style={{ color: 'var(--accent)' }} />
        <h1 className="pages-list-title">Theme</h1>
      </div>
      <div style={{ padding: 24 }}>
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 12 }}>
            Presets
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
            {THEMES.map(t => (
              <div key={t.key} onClick={() => applyTheme(t.accent)} style={{
                background: 'var(--panel)',
                border: `2px solid ${currentAccent === t.accent ? t.accent : 'var(--border)'}`,
                borderRadius: 'var(--radius-lg)', padding: 14, cursor: 'pointer', transition: 'all 0.15s',
              }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: t.accent, marginBottom: 8 }} />
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)' }}>{t.name}</div>
                <div style={{ fontFamily: 'Geist Mono, monospace', fontSize: 10, color: 'var(--muted)', marginTop: 2 }}>{t.accent}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--muted)', marginBottom: 12 }}>
            Radius
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            {['none', 'small', 'medium', 'large', 'full'].map(r => (
              <div key={r} onClick={() => applyRadius(r)} style={{
                background: 'var(--panel)',
                border: `2px solid ${currentRadius === r ? 'var(--accent)' : 'var(--border)'}`,
                borderRadius: r === 'none' ? 0 : r === 'small' ? 4 : r === 'medium' ? 8 : r === 'large' ? 14 : 100,
                padding: '8px 14px', cursor: 'pointer', fontSize: 12,
                color: currentRadius === r ? 'var(--accent)' : 'var(--text-2)', fontWeight: 500,
              }}>
                {r}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
