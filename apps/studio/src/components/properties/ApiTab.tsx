import React from 'react';
import type { ApiDef, Bin } from '../../types';

interface ApiTabProps { bin: Bin; apis: Record<string, ApiDef>; }

function ApiCard({ name, def, pathInfo }: { name: string; def: ApiDef; pathInfo?: string[] }) {
  return (
    <div className="props-section">
      <div className="props-section-title">{name}</div>
      <div className="api-card">
        <div className="api-row">
          <span className={`method-badge ${def.methods.toLowerCase()}`}>{def.methods}</span>
          <span className="api-url">{def.url}</span>
        </div>
        {def.response && (
          <div className="api-row">
            <span style={{ fontSize: 10, color: 'var(--muted)', minWidth: 52 }}>Response</span>
            <span style={{ fontSize: 11, fontFamily: 'Geist Mono, monospace', color: 'var(--ok)' }}>{def.response}</span>
          </div>
        )}
        {pathInfo && (
          <div className="api-row">
            <span style={{ fontSize: 10, color: 'var(--muted)', minWidth: 52 }}>Path</span>
            <span style={{ fontSize: 11, fontFamily: 'Geist Mono, monospace', color: 'var(--accent)' }}>
              {pathInfo.join(' → ')}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

export function ApiTab({ bin, apis }: ApiTabProps) {
  const apiDef    = bin.element.api?.name    ? apis[bin.element.api.name]    : null;
  const deleteDef = bin.element.apiDelete?.name ? apis[bin.element.apiDelete.name] : null;

  if (!apiDef && !deleteDef) {
    return (
      <div className="props-section">
        <div style={{ color: 'var(--muted)', fontSize: 12, textAlign: 'center', padding: 16 }}>
          No API bound to this element
        </div>
      </div>
    );
  }

  return (
    <>
      {apiDef    && <ApiCard name="List API"   def={apiDef}    pathInfo={bin.element.apiInfo?.paths} />}
      {deleteDef && <ApiCard name="Delete API" def={deleteDef} />}
    </>
  );
}
