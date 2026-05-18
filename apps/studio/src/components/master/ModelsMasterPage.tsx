import React from 'react';
import { Models, Plus, Trash } from '../../icons';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';

export function ModelsMasterPage() {
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);
  const configSvc = useConfigService();
  const models    = config.models;

  function handleNewModel() {
    const name = prompt('Model name (e.g. User):');
    if (!name) return;
    setConfig(configSvc.setModel(config, name, { id: 'string' }));
  }

  function handleRemoveModel(key: string) {
    if (!confirm(`Remove model "${key}"?`)) return;
    setConfig(configSvc.removeModel(config, key));
  }

  return (
    <div style={{ flex: 1, background: 'var(--bg)', overflow: 'auto' }}>
      <div className="pages-list-header">
        <Models size={20} style={{ color: 'var(--accent)' }} />
        <h1 className="pages-list-title">Data Models</h1>
        <div style={{ flex: 1 }} />
        <button className="btn primary" onClick={handleNewModel}><Plus size={13} />New Model</button>
      </div>
      <div style={{ padding: 24, display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {Object.entries(models).map(([name, def]) => {
          const fields = Object.entries(def);
          return (
            <div key={name} style={{
              background: 'var(--panel)', border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)',
            }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '10px 14px', borderBottom: '1px solid var(--border)',
                background: 'var(--panel-2)',
              }}>
                <div style={{
                  width: 28, height: 28, borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-soft)', color: 'var(--accent)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <Models size={14} />
                </div>
                <span style={{ fontWeight: 600, fontSize: 13 }}>{name}</span>
                <span className="tab-count" style={{ marginLeft: 'auto' }}>{fields.length} fields</span>
                <button
                  className="bin-tool-btn danger"
                  title="Remove"
                  onClick={() => handleRemoveModel(name)}
                  style={{ marginLeft: 4 }}
                >
                  <Trash size={11} />
                </button>
              </div>
              <div style={{ padding: 12 }}>
                {fields.map(([field, type]) => (
                  <div key={field} style={{
                    display: 'flex', alignItems: 'center', gap: 8,
                    padding: '4px 0', borderBottom: '1px solid var(--border)', fontSize: 12,
                  }}>
                    <span style={{ fontFamily: 'Geist Mono, monospace', color: 'var(--accent)', flex: 1 }}>{field}</span>
                    <span style={{ color: 'var(--muted)', fontSize: 11 }}>
                      {typeof type === 'string' ? type : `enum(${Object.keys(type.collection).join(', ')})`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
