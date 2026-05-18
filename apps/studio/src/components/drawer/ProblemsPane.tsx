import React from 'react';
import { Info, Warn } from '../../icons';

const PROBLEMS = [
  { type: 'warn', msg: 'bin-dept: API "listDepartments" response path not set', loc: 'employee-form › bin-dept' },
  { type: 'info', msg: 'bin-save-btn: No success/error feedback configured',    loc: 'employee-form › bin-save-btn' },
];

export function ProblemsPane() {
  return (
    <div className="problems-pane">
      {PROBLEMS.map((p, i) => (
        <div key={i} className="problem-row">
          <span className="problem-type">
            {p.type === 'warn'
              ? <Warn size={13} style={{ color: 'var(--warn)' }} />
              : <Info size={13} style={{ color: 'var(--accent)' }} />}
          </span>
          <span className="problem-msg">{p.msg}</span>
          <span className="problem-loc">{p.loc}</span>
        </div>
      ))}
    </div>
  );
}

export const PROBLEMS_COUNT = PROBLEMS.length;
