import React from 'react';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import type { Bin, BinElement } from '../../types';
import { GridSpan } from './GridSpan';

function useUpdateBinElement(bin: Bin) {
  const configSvc = useConfigService();
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);

  return (patch: Partial<BinElement>) => {
    setConfig(configSvc.updateBin(config, bin.id, { element: { ...bin.element, ...patch } }));
  };
}

function DataTableProps({ bin }: { bin: Bin }) {
  const updateEl = useUpdateBinElement(bin);
  const cols = bin.element.columns ?? [];

  return (
    <>
      <div className="props-section">
        <div className="props-section-title">General</div>
        <div className="prop-row">
          <span className="prop-label">Title</span>
          <div className="prop-value">
            <input
              className="prop-input"
              value={bin.element.title ?? ''}
              onChange={e => updateEl({ title: e.target.value })}
            />
          </div>
        </div>
        {(['canEdit', 'canDelete', 'canSearchAllColumns'] as const).map(key => (
          <div key={key} className="prop-row">
            <span className="prop-label">{key === 'canEdit' ? 'Can Edit' : key === 'canDelete' ? 'Can Delete' : 'Search All'}</span>
            <div className="prop-value">
              <label className="prop-toggle">
                <label className="toggle-switch">
                  <input
                    type="checkbox"
                    checked={!!bin.element[key]}
                    onChange={e => updateEl({ [key]: e.target.checked })}
                  />
                  <div className="toggle-track" /><div className="toggle-thumb" />
                </label>
              </label>
            </div>
          </div>
        ))}
      </div>

      {cols.length > 0 && (
        <div className="props-section">
          <div className="props-section-title">Columns ({cols.length})</div>
          <div className="cols-list">
            {cols.map(c => (
              <div key={c.accessorKey} className="col-row">
                <span className="col-key">{c.accessorKey}</span>
                <span className="col-header">{c.header}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {bin.element.modalContainer && (
        <div className="props-section">
          <div className="props-section-title">Modal</div>
          <div className="prop-row">
            <span className="prop-label">Container</span>
            <div className="prop-value">
              <input className="prop-input" defaultValue={bin.element.modalContainer.$ref} readOnly />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export function GeneralProps({ bin }: { bin: Bin }) {
  const updateEl = useUpdateBinElement(bin);
  const el       = bin.element;
  const isTable  = bin.type === 'datatable' || bin.type === 'datatable2';
  if (isTable) return <DataTableProps bin={bin} />;

  return (
    <>
      <div className="props-section">
        <div className="props-section-title">Grid Span</div>
        <GridSpan bin={bin} />
      </div>
      <div className="props-section">
        <div className="props-section-title">Element</div>
        {el.name        !== undefined && <PropRow label="Name"        value={el.name}        onChange={v => updateEl({ name: v })} />}
        {el.label       !== undefined && <PropRow label="Label"       value={el.label}       onChange={v => updateEl({ label: v })} />}
        {el.placeholder !== undefined && <PropRow label="Placeholder" value={el.placeholder} onChange={v => updateEl({ placeholder: v })} />}
        {el.helperText  !== undefined && <PropRow label="Helper"      value={el.helperText}  onChange={v => updateEl({ helperText: v })} />}
        {el.icon        !== undefined && <PropRow label="Icon"        value={el.icon}        onChange={v => updateEl({ icon: v })} />}
        {el.align !== undefined && (
          <div className="prop-row">
            <span className="prop-label">Align</span>
            <div className="prop-value">
              <select
                className="prop-select"
                value={el.align}
                onChange={e => updateEl({ align: e.target.value as 'left' | 'center' | 'right' })}
              >
                <option value="left">Left</option>
                <option value="center">Center</option>
                <option value="right">Right</option>
              </select>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

function PropRow({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="prop-row">
      <span className="prop-label">{label}</span>
      <div className="prop-value">
        <input className="prop-input" value={value} onChange={e => onChange(e.target.value)} />
      </div>
    </div>
  );
}
