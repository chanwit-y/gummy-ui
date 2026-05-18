import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Breakpoint, Bin } from '../../types';
import { BinCell } from './BinCell';

interface SortableBinCellProps {
  bin:           Bin;
  bp:            Breakpoint;
  selected:      boolean;
  onSelect:      () => void;
  onDelete:      () => void;
  containerName: string;
}

export function SortableBinCell({ bin, bp, selected, onSelect, onDelete, containerName }: SortableBinCellProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: bin.id,
    data: { source: 'bin', bin, containerName },
  });

  const style: React.CSSProperties = {
    transform: CSS.Transform.toString(transform),
    transition,
    gridColumn: `span ${(bin[bp] as number) ?? 12}`,
    opacity: isDragging ? 0 : 1,
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <BinCell
        bin={bin}
        bp={bp}
        selected={selected}
        onSelect={onSelect}
        onDelete={onDelete}
        dragHandle={listeners}
      />
    </div>
  );
}
