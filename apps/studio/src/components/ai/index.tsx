import React, { useRef, useState } from 'react';
import { Bolt, Close, Send, Sparkles } from '../../icons';
import { useStudioStore } from '../../store';
import { Msg, PendingMsg } from './Message';

const SUGGESTION_CHIPS = [
  'Add export CSV button',
  'Add date range filter',
  'Make name column sortable',
  'Add bulk delete action',
];

export function AiPanel() {
  const aiOpen    = useStudioStore(s => s.aiOpen);
  const aiMode    = useStudioStore(s => s.aiMode);
  const aiHistory = useStudioStore(s => s.aiHistory);
  const aiPending = useStudioStore(s => s.aiPending);
  const setAiOpen = useStudioStore(s => s.setAiOpen);
  const setAiMode = useStudioStore(s => s.setAiMode);
  const sendMsg   = useStudioStore(s => s.sendAiMessage);

  const [draft, setDraft] = useState('');
  const textareaRef       = useRef<HTMLTextAreaElement>(null);

  function handleSend() {
    const text = draft.trim();
    if (!text) return;
    sendMsg(text);
    setDraft('');
  }

  function handleChip(chip: string) {
    setDraft(chip);
    textareaRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); }
  }

  return (
    <>
      <div className={`ai-overlay${aiOpen ? ' open' : ''}`} onClick={() => setAiOpen(false)} />
      <div className={`ai-panel${aiOpen ? ' open' : ''}`}>

        <div className="ai-header">
          <div className="ai-mark"><Sparkles size={14} /></div>
          <span className="ai-title">AI Assistant</span>
          <div className="ai-mode-switch">
            <button className={`ai-mode-btn${aiMode === 'generate' ? ' active' : ''}`} onClick={() => setAiMode('generate')}>
              <Bolt size={11} style={{ marginRight: 3 }} />Generate
            </button>
            <button className={`ai-mode-btn${aiMode === 'refine' ? ' active' : ''}`} onClick={() => setAiMode('refine')}>
              Refine
            </button>
          </div>
          <button className="btn icon-only" onClick={() => setAiOpen(false)} title="Close">
            <Close size={14} />
          </button>
        </div>

        <div className="ai-history">
          {aiHistory.map((msg, i) => <Msg key={i} msg={msg} />)}
          {aiPending && <PendingMsg />}
        </div>

        <div className="ai-chips">
          {SUGGESTION_CHIPS.map(chip => (
            <button key={chip} className="ai-chip" onClick={() => handleChip(chip)}>
              <Sparkles size={10} />{chip}
            </button>
          ))}
        </div>

        <div className="ai-composer">
          <div className="ai-composer-box">
            <textarea
              ref={textareaRef}
              className="ai-composer-input"
              placeholder={aiMode === 'generate'
                ? 'Describe the page or component to generate…'
                : 'Describe changes to the selected element…'}
              value={draft}
              onChange={e => setDraft(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={2}
            />
            <div className="ai-composer-footer">
              <div className="ai-context-pills">
                <span className="ai-context-pill">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                  employee-list
                </span>
                <span className="ai-context-pill">
                  <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="3" y1="9" x2="21" y2="9" />
                    <line x1="3" y1="15" x2="21" y2="15" />
                    <line x1="9" y1="9" x2="9" y2="21" />
                  </svg>
                  bin-table
                </span>
              </div>
              <button
                className="ai-send-btn"
                onClick={handleSend}
                disabled={!draft.trim() || aiPending}
                title="Send (Enter)"
              >
                <Send size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
