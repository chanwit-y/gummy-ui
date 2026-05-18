import React from 'react';
import { Edit, Trash } from '../../icons';
import { SAMPLE_ROWS } from '../../data';
import type { Bin } from '../../types';

function StatusChip({ status }: { status: string }) {
  const s = status.toLowerCase().replace(' ', '');
  const cls = `dt-status-chip ${s === 'active' ? 'active' : s === 'inactive' ? 'inactive' : 'onleave'}`;
  return <span className={cls}>{status}</span>;
}

export function DataTablePreview({ bin }: { bin: Bin }) {
  const cols  = bin.element.columns ?? [];
  const title = bin.element.title ?? 'Table';

  return (
    <div className="dt-wrapper">
      <div className="dt-toolbar">
        <span className="dt-title">{title}</span>
        <div className="dt-spacer" />
        <div className="dt-search">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input placeholder="Search…" readOnly />
        </div>
        <button className="btn ghost-bordered" style={{ padding: '3px 7px', fontSize: 11 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
          </svg>
          Filter
        </button>
        <button className="btn primary" style={{ padding: '3px 8px', fontSize: 11 }}>+ New</button>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table className="dt-table">
          <thead>
            <tr>
              {cols.slice(0, 5).map(c => <th key={c.accessorKey}>{c.header}</th>)}
              {(bin.element.canEdit || bin.element.canDelete) && <th>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {SAMPLE_ROWS.slice(0, 3).map((row, ri) => (
              <tr key={ri}>
                {cols.slice(0, 5).map(c => (
                  <td key={c.accessorKey}>
                    {c.accessorKey === 'status'
                      ? <StatusChip status={String((row as Record<string, unknown>)[c.accessorKey!] ?? '')} />
                      : String((row as Record<string, unknown>)[c.accessorKey!] ?? '')}
                  </td>
                ))}
                {(bin.element.canEdit || bin.element.canDelete) && (
                  <td>
                    <div className="dt-actions">
                      {bin.element.canEdit   && <button className="dt-action-btn" title="Edit"><Edit size={11} /></button>}
                      {bin.element.canDelete && <button className="dt-action-btn" title="Delete"><Trash size={11} /></button>}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="dt-pagination">
        <span>Showing 1–3 of 47</span>
        <div style={{ flex: 1 }} />
        <button className="dt-page-btn">‹</button>
        <button className="dt-page-btn active">1</button>
        <button className="dt-page-btn">2</button>
        <button className="dt-page-btn">3</button>
        <button className="dt-page-btn">›</button>
      </div>
    </div>
  );
}
