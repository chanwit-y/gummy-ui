import React from 'react';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import type { Bin } from '../../types';

export function ValidationTab({ bin }: { bin: Bin }) {
  const configSvc = useConfigService();
  const config    = useStudioStore(s => s.config);
  const setConfig = useStudioStore(s => s.setConfig);
  const v         = bin.element.validation ?? {};

  function handleRequiredToggle(checked: boolean) {
    setConfig(configSvc.updateBin(config, bin.id, {
      element: { ...bin.element, validation: { ...v, required: checked } },
    }));
  }

  return (
    <>
      <div className="props-section">
        <div className="props-section-title">Rules</div>
        <div className="prop-row">
          <span className="prop-label">Required</span>
          <div className="prop-value">
            <label className="prop-toggle">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={!!v.required}
                  onChange={e => handleRequiredToggle(e.target.checked)}
                />
                <div className="toggle-track" /><div className="toggle-thumb" />
              </label>
            </label>
          </div>
        </div>
      </div>
      <div className="props-section">
        <div className="props-section-title">Custom (Zod)</div>
        <textarea
          className="prop-textarea"
          placeholder="z.string().min(2).max(100)"
          style={{ fontFamily: 'Geist Mono, monospace', fontSize: 11, minHeight: 80 }}
        />
      </div>
    </>
  );
}
