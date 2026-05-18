import React, { useMemo, useState } from 'react';
import type { Config } from '../../types';

function syntaxJson(json: string): string {
  return json
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      match => {
        let cls = 'json-num';
        if (/^"/.test(match)) cls = /:$/.test(match) ? 'json-key' : 'json-str';
        else if (/true|false/.test(match)) cls = 'json-bool';
        else if (/null/.test(match)) cls = 'json-null';
        return `<span class="${cls}">${match}</span>`;
      },
    );
}

const SECTIONS = ['meta', 'theme', 'models', 'apis', 'containers'];

export function JsonView({ config }: { config: Config }) {
  const [active, setActive] = useState('meta');

  const highlighted = useMemo(() => {
    const val = (config as unknown as Record<string, unknown>)[active];
    return syntaxJson(JSON.stringify(val, null, 2));
  }, [config, active]);

  return (
    <div className="json-view">
      <div className="json-outline">
        {SECTIONS.map(s => (
          <div
            key={s}
            className={`json-outline-item${active === s ? ' active' : ''}`}
            onClick={() => setActive(s)}
          >
            <span className="mono" style={{ fontSize: 11 }}>{s}</span>
          </div>
        ))}
      </div>
      <div className="json-code">
        <pre
          style={{ margin: 0, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}
          dangerouslySetInnerHTML={{ __html: highlighted }}
        />
      </div>
    </div>
  );
}
