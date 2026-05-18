import React from 'react';
import { Calendar, Confirm, Modal as ModalIcon } from '../../icons';
import type { Bin } from '../../types';
import { DataTablePreview } from './DataTablePreview';

export function ElementPreview({ bin }: { bin: Bin }) {
  const el = bin.element;

  switch (bin.type) {
    case 'textField':
    case 'autocomplete2':
      return (
        <div className="bin-preview">
          {el.label && <span className="preview-label">{el.label}</span>}
          <div className="preview-input">{el.placeholder ?? ''}</div>
        </div>
      );
    case 'textarea':
      return (
        <div className="bin-preview">
          {el.label && <span className="preview-label">{el.label}</span>}
          <div className="preview-textarea" />
        </div>
      );
    case 'selectField':
    case 'multiAutocomplete':
      return (
        <div className="bin-preview">
          {el.label && <span className="preview-label">{el.label}</span>}
          <div className="preview-select">
            <span>{el.placeholder ?? 'Select…'}</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        </div>
      );
    case 'checkbox':
      return (
        <div className="bin-preview">
          <div className="preview-checkbox-row">
            <div className="preview-checkbox" />
            <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{el.label ?? 'Checkbox'}</span>
          </div>
        </div>
      );
    case 'radio':
      return (
        <div className="bin-preview">
          <div className="preview-checkbox-row">
            <div className="preview-checkbox" style={{ borderRadius: '50%' }} />
            <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{el.label ?? 'Radio option'}</span>
          </div>
        </div>
      );
    case 'datePicker':
      return (
        <div className="bin-preview">
          {el.label && <span className="preview-label">{el.label}</span>}
          <div className="preview-select">
            <span style={{ color: 'var(--muted)' }}>Pick a date</span>
            <Calendar size={12} />
          </div>
        </div>
      );
    case 'dateTimePicker':
      return (
        <div className="bin-preview">
          {el.label && <span className="preview-label">{el.label}</span>}
          <div className="preview-select">
            <span style={{ color: 'var(--muted)' }}>Pick date & time</span>
          </div>
        </div>
      );
    case 'hidden':
      return (
        <div className="bin-preview">
          <div className="preview-empty" style={{ fontSize: 10 }}>hidden: {el.name ?? '—'}</div>
        </div>
      );
    case 'text':
      return (
        <div className="bin-preview">
          <span style={{ fontSize: 12, color: 'var(--text-2)' }}>{el.label ?? el.name ?? 'Text block'}</span>
        </div>
      );
    case 'icon':
      return (
        <div className="bin-preview" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontSize: 18 }}>★</span>
          {el.label && <span style={{ fontSize: 11, color: 'var(--text-2)' }}>{el.label}</span>}
        </div>
      );
    case 'container':
      return (
        <div className="bin-preview">
          <div className="preview-empty" style={{ minHeight: 48 }}>
            <span style={{ color: 'var(--muted-2)', fontSize: 11 }}>Container</span>
          </div>
        </div>
      );
    case 'empty':
      return <div className="bin-preview" style={{ padding: 4 }}><div className="preview-empty" /></div>;
    case 'datatable':
    case 'datatable2':
      return <DataTablePreview bin={bin} />;
    case 'button':
      return (
        <div className="bin-preview">
          <div
            className="preview-btn"
            style={{ display: 'inline-flex', marginLeft: el.align === 'right' ? 'auto' : 0 }}
          >
            {el.label ?? 'Button'}
          </div>
        </div>
      );
    case 'confirmBox':
      return (
        <div className="bin-preview">
          <div className="preview-confirm">
            <Confirm size={13} />
            <span>{el.title ?? 'Confirm action'}</span>
          </div>
        </div>
      );
    case 'modal':
      return (
        <div className="bin-preview">
          <div className="preview-modal-ref">
            <ModalIcon size={12} />
            <span>Modal: {el.modalId ?? el.name ?? '—'}</span>
          </div>
        </div>
      );
    default:
      return <div className="bin-preview"><div className="preview-empty">{bin.type}</div></div>;
  }
}
