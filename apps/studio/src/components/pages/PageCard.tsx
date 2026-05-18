import React from 'react';
import { Copy, Pages, Trash, Warn } from '../../icons';
import { STATUS_META } from '../../data';
import type { PageMeta } from '../../types';

interface PageCardProps {
  page: PageMeta;
  onOpen: () => void;
  onDelete?: () => void;
  onDuplicate?: () => void;
}

export function PageCard({ page, onOpen, onDelete, onDuplicate }: PageCardProps) {
  const meta        = STATUS_META[page.status];
  const updatedDate = new Date(page.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
  });

  return (
    <div className="page-card" onClick={onOpen}>
      <div className="page-card-header">
        <div className="page-card-icon"><Pages size={18} /></div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div className="page-card-name">{page.name}</div>
          <div className="page-card-route">{page.route}</div>
        </div>
        <div style={{ display: 'flex', gap: 4 }}>
          {onDuplicate && (
            <button
              className="bin-tool-btn"
              title="Duplicate"
              onClick={e => { e.stopPropagation(); onDuplicate(); }}
            >
              <Copy size={11} />
            </button>
          )}
          {onDelete && (
            <button
              className="bin-tool-btn danger"
              title="Delete"
              onClick={e => { e.stopPropagation(); onDelete(); }}
            >
              <Trash size={11} />
            </button>
          )}
        </div>
        <span className="status-chip" style={{ background: meta.soft, color: meta.color }}>
          {meta.label}
        </span>
      </div>

      <div className="page-card-desc">{page.description}</div>

      <div className="page-card-tags">
        {page.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
      </div>

      <div className="page-card-meta">
        <div className="page-meta-item">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" />
            <line x1="9" y1="9" x2="9" y2="21" />
          </svg>
          {page.binCount} elements
        </div>
        <div className="page-meta-item">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
          </svg>
          {page.apis.length} APIs
        </div>
        {page.issues > 0 && (
          <div className="page-meta-item" style={{ color: 'var(--warn)' }}>
            <Warn size={11} />
            {page.issues} issue{page.issues > 1 ? 's' : ''}
          </div>
        )}
        <div className="page-meta-item" style={{ marginLeft: 'auto' }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          {updatedDate}
        </div>
      </div>
    </div>
  );
}
