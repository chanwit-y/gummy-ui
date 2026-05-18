import React, { useState } from 'react';
import { useStudioStore } from '../../store';
import { ApiTab } from './ApiTab';
import { ConditionsTab } from './ConditionsTab';
import { GeneralProps } from './GeneralProps';
import { PropsHeader } from './PropsHeader';
import { ValidationTab } from './ValidationTab';

type TabKey = 'props' | 'cond' | 'api' | 'validation';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'props',      label: 'Properties' },
  { key: 'cond',       label: 'Conditions' },
  { key: 'api',        label: 'API'        },
  { key: 'validation', label: 'Validation' },
];

export function PropertiesPanel() {
  const [tab, setTab] = useState<TabKey>('props');

  const bin  = useStudioStore(s => s.getSelectedBin());
  const apis = useStudioStore(s => s.config.apis);

  if (!bin) {
    return (
      <aside className="props-panel">
        <div className="props-empty">
          <div className="props-empty-icon">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
              <rect x="3" y="3" width="18" height="18" rx="2" strokeDasharray="5 3" />
            </svg>
          </div>
          <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-2)' }}>No element selected</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', textAlign: 'center' }}>
            Click any element on the canvas to inspect and edit its properties.
          </div>
        </div>
      </aside>
    );
  }

  const hasApi        = !!bin.element.api;
  const hasValidation = !!(bin.element.validation && Object.keys(bin.element.validation).length);
  const hasCond       = !!bin.condition;

  const counts: Record<TabKey, number> = {
    props:      0,
    cond:       hasCond ? 1 : 0,
    api:        hasApi ? 1 : 0,
    validation: hasValidation ? 1 : 0,
  };

  return (
    <aside className="props-panel">
      <PropsHeader bin={bin} />

      <div className="props-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`props-tab${tab === t.key ? ' active' : ''}`}
            onClick={() => setTab(t.key)}
          >
            {t.label}
            {counts[t.key] > 0 && <span className="tab-count">{counts[t.key]}</span>}
          </button>
        ))}
      </div>

      <div className="props-body">
        {tab === 'props'      && <GeneralProps bin={bin} />}
        {tab === 'cond'       && <ConditionsTab bin={bin} />}
        {tab === 'api'        && <ApiTab bin={bin} apis={apis} />}
        {tab === 'validation' && <ValidationTab bin={bin} />}
      </div>
    </aside>
  );
}
