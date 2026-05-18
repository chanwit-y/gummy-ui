import React from 'react';
import { Sparkles } from '../../icons';
import type { AiMessage } from '../../types';

export function Msg({ msg }: { msg: AiMessage }) {
  return (
    <div className={`ai-msg ${msg.role}`}>
      <div className={`ai-avatar${msg.role === 'assistant' ? ' assistant' : ''}`}>
        {msg.role === 'assistant' ? <Sparkles size={12} /> : 'U'}
      </div>
      <div>
        <div className="ai-bubble">{msg.text}</div>
        {msg.diff && msg.diff.length > 0 && (
          <div className="ai-diff">
            {msg.diff.map((line, i) => (
              <div key={i} className={`ai-diff-line ${line.kind}`}>{line.text}</div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function PendingMsg() {
  return (
    <div className="ai-pending">
      <div className="ai-avatar assistant"><Sparkles size={12} /></div>
      <div className="ai-thinking">
        <div className="ai-dot" /><div className="ai-dot" /><div className="ai-dot" />
      </div>
    </div>
  );
}
