import React from 'react';
import { Code, Copy, Eye, Trash } from '../../icons';
import type { Bin, Breakpoint } from '../../types';
import { ElementPreview } from './ElementPreview';

interface BinCellProps {
  bin:        Bin;
  bp:         Breakpoint;
  selected:   boolean;
  onSelect:   () => void;
  onDelete?:  () => void;
  dragHandle?: React.HTMLAttributes<HTMLDivElement>;
  isDragging?: boolean;
}

export function BinCell({ bin, bp, selected, onSelect, onDelete, dragHandle, isDragging }: BinCellProps) {
  const span = (bin[bp] as number) ?? 12;

  return (
    <div
      className={`bin${selected ? ' selected' : ''}${isDragging ? ' dragging' : ''}`}
      style={{ gridColumn: `span ${span}` }}
      onClick={e => { e.stopPropagation(); onSelect(); }}
    >
      <div className="bin-tag">{bin.type} · {span}col</div>
      <div className="bin-toolbar">
        <button className="bin-tool-btn" title="Copy"><Copy size={10} /></button>
        <button className="bin-tool-btn" title="Hide"><Eye size={10} /></button>
        <button className="bin-tool-btn" title="View JSON"><Code size={10} /></button>
        <button
          className="bin-tool-btn danger"
          title="Delete"
          onClick={e => { e.stopPropagation(); onDelete?.(); }}
        >
          <Trash size={10} />
        </button>
      </div>
      <ElementPreview bin={bin} />
      <div className="bin-handle" {...dragHandle} />
    </div>
  );
}
