import React from 'react';
import type { Bin } from '../../types';

export function ConditionsTab({ bin }: { bin: Bin }) {
  return (
    <div className="props-section">
      <div className="props-section-title">Show/Hide Condition</div>
      {bin.condition ? (
        <div className="cond-row">
          <select className="cond-select"><option>field</option></select>
          <select className="cond-select" defaultValue="eq">
            <option value="eq">equals</option>
            <option value="neq">not equals</option>
            <option value="gt">greater than</option>
            <option value="lt">less than</option>
          </select>
          <select className="cond-select"><option>value</option></select>
        </div>
      ) : (
        <div style={{ color: 'var(--muted)', fontSize: 12, textAlign: 'center', padding: 16 }}>
          No conditions set. Add a condition to control visibility.
        </div>
      )}
      <button className="btn ghost-bordered" style={{ width: '100%', justifyContent: 'center', marginTop: 8 }}>
        + Add Condition
      </button>
    </div>
  );
}
