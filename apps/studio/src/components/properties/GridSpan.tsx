import React from 'react';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import type { Bin } from '../../types';

const BPS = [
  { key: 'sm', label: 'SM' },
  { key: 'md', label: 'MD' },
  { key: 'lg', label: 'LG' },
  { key: 'xl', label: 'XL' },
];

export function GridSpan({ bin }: { bin: Bin }) {
  const configSvc = useConfigService();
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);
  const lgSpan    = (bin.lg as number) ?? 12;

  function handleSpanChange(bpKey: string, value: number) {
    const clamped = Math.max(1, Math.min(12, value));
    setConfig(configSvc.updateBin(config, bin.id, { [bpKey]: clamped }));
  }

  return (
    <div className="grid-span-row">
      <div className="grid-span-inputs">
        {BPS.map(b => (
          <div key={b.key} className="grid-span-input-wrap">
            <span className="grid-span-label">{b.label}</span>
            <input
              className="grid-span-input"
              type="number"
              min={1}
              max={12}
              value={(bin[b.key] as number) ?? 12}
              onChange={e => handleSpanChange(b.key, Number(e.target.value))}
            />
          </div>
        ))}
      </div>
      <div className="grid-span-bar">
        {Array.from({ length: 12 }, (_, i) => (
          <div key={i} className={`grid-span-cell${i < lgSpan ? ' filled' : ''}`} />
        ))}
      </div>
    </div>
  );
}
