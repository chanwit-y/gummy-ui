import React from 'react';
import { Apis, Plus, Trash } from '../../icons';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import type { HttpMethod } from '../../types';

export function ApisMasterPage() {
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);
  const configSvc = useConfigService();
  const apis      = config.apis;

  function handleNewApi() {
    const name = prompt('API name (e.g. listUsers):');
    if (!name) return;
    const url = prompt('URL (e.g. /api/users):');
    if (!url) return;
    const method = (prompt('Method (GET, POST, PATCH, PUT, DELETE):', 'GET') ?? 'GET').toUpperCase() as HttpMethod;
    setConfig(configSvc.setApi(config, name, { url, methods: method, withOptions: false }));
  }

  function handleRemoveApi(key: string) {
    if (!confirm(`Remove API "${key}"?`)) return;
    setConfig(configSvc.removeApi(config, key));
  }

  return (
    <div style={{ flex: 1, background: 'var(--bg)', overflow: 'auto' }}>
      <div className="pages-list-header">
        <Apis size={20} style={{ color: 'var(--accent)' }} />
        <h1 className="pages-list-title">APIs</h1>
        <div style={{ flex: 1 }} />
        <button className="btn primary" onClick={handleNewApi}><Plus size={13} />New API</button>
      </div>
      <div style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 8, maxWidth: 720 }}>
        {Object.entries(apis).map(([name, def]) => (
          <div key={name} style={{
            background: 'var(--panel)', border: '1px solid var(--border)',
            borderRadius: 'var(--radius)', padding: 14,
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <span className={`method-badge ${def.methods.toLowerCase()}`}>{def.methods}</span>
            <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text)', minWidth: 160 }}>{name}</span>
            <span style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, color: 'var(--muted)', flex: 1 }}>{def.url}</span>
            {def.response && (
              <span style={{ fontSize: 11, color: 'var(--ok)', fontFamily: 'Geist Mono, monospace' }}>→ {def.response}</span>
            )}
            <button
              className="bin-tool-btn danger"
              title="Remove"
              onClick={() => handleRemoveApi(name)}
            >
              <Trash size={11} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
