import React from 'react';
import { Bolt, Code, Logo, Moon, Play, Redo, Save, Sparkles, Sun, Undo } from '../../icons';
import { useStudioStore } from '../../store';
import { useConfigService } from '../../services';

export function Header() {
  const theme      = useStudioStore(s => s.theme);
  const pageKey    = useStudioStore(s => s.pageKey);
  const projectId  = useStudioStore(s => s.projectId);
  const config     = useStudioStore(s => s.config);
  const toggleTheme = useStudioStore(s => s.toggleTheme);
  const setAiOpen  = useStudioStore(s => s.setAiOpen);

  const configSvc = useConfigService();

  async function handleSave() {
    if (!projectId || !pageKey) return;
    await configSvc.save(projectId, pageKey, config);
  }

  return (
    <header className="header">
      <div className="header-brand">
        <div className="brand-mark">
          <Logo size={14} stroke="#fff" />
        </div>
        <span className="brand-name">Forge</span>
      </div>

      <div className="project-pill">
        <span className="project-dot" />
        <span>{config.meta.name}</span>
        <span style={{ color: 'var(--muted-2)' }}>▾</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <button className="btn icon-only" title="Undo"><Undo size={14} /></button>
        <button className="btn icon-only" title="Redo"><Redo size={14} /></button>
      </div>

      <div className="header-spacer" />

      <div className="header-right">
        <button className="btn ghost-bordered" onClick={toggleTheme} title="Toggle theme">
          {theme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
          {theme === 'light' ? 'Dark' : 'Light'}
        </button>

        <button className="btn ghost-bordered">
          <Code size={13} />
          Export JSON
        </button>

        <button className="btn ghost-bordered">
          <Play size={13} />
          Preview
          <kbd className="kbd">⌘P</kbd>
        </button>

        <button className="btn primary" onClick={handleSave}>
          <Save size={13} />
          Save
          <kbd className="kbd" style={{ background: 'rgba(255,255,255,.15)', color: '#fff', border: 'none' }}>⌘S</kbd>
        </button>

        <button className="btn accent" onClick={() => setAiOpen(true)}>
          <Sparkles size={13} />
          AI
        </button>
      </div>
    </header>
  );
}
