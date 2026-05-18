'use client';

import React, { createContext, useContext, useState } from 'react';
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import type { Bin, BinType } from '../../types';
import { BinCell } from './BinCell';

// ---------------------------------------------------------------------------
// Active drag context — consumed by Palette for styling while dragging
// ---------------------------------------------------------------------------

interface ActiveDragPalette { source: 'palette'; itemType: string; itemName: string; }
interface ActiveDragBin     { source: 'bin';     bin: Bin; containerName: string; }
type ActiveDrag = ActiveDragPalette | ActiveDragBin | null;

const ActiveDragCtx = createContext<ActiveDrag>(null);
export const useActiveDrag = () => useContext(ActiveDragCtx);

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function CanvasDndProvider({ children }: { children: React.ReactNode }) {
  const [activeDrag, setActiveDrag] = useState<ActiveDrag>(null);
  const configSvc  = useConfigService();
  const config     = useStudioStore(s => s.config);
  const setConfig  = useStudioStore(s => s.setConfig);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  );

  function handleDragStart(event: DragStartEvent) {
    const data = event.active.data.current;
    if (!data) return;
    if (data.source === 'palette') {
      setActiveDrag({ source: 'palette', itemType: data.itemType, itemName: data.itemName });
    } else if (data.source === 'bin') {
      setActiveDrag({ source: 'bin', bin: data.bin, containerName: data.containerName });
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    setActiveDrag(null);
    if (!over) return;

    const activeData = active.data.current;
    const overData   = over.data.current;

    if (activeData?.source === 'palette') {
      let containerName: string | undefined;
      let atIndex: number | undefined;

      if (overData?.source === 'bin') {
        containerName = overData.containerName as string;
        const container = config.containers.find(c => c.name === containerName);
        atIndex = container?.bins.findIndex(b => b.id === String(over.id)) ?? undefined;
      } else if (overData?.source === 'container') {
        containerName = overData.containerName as string;
      }

      if (containerName) {
        setConfig(configSvc.addBin(config, containerName, activeData.itemType as BinType, atIndex));
      }
    } else if (activeData?.source === 'bin') {
      if (active.id === over.id) return;
      const containerName = activeData.containerName as string;
      setConfig(configSvc.reorderBins(config, containerName, String(active.id), String(over.id)));
    }
  }

  const bp = useStudioStore(s => s.bp);

  return (
    <ActiveDragCtx.Provider value={activeDrag}>
      <DndContext sensors={sensors} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
        {children}
        <DragOverlay dropAnimation={null}>
          {activeDrag?.source === 'bin' ? (
            <BinCell
              bin={activeDrag.bin}
              bp={bp}
              selected={false}
              onSelect={() => {}}
              isDragging
            />
          ) : activeDrag?.source === 'palette' ? (
            <div className="palette-drag-ghost">
              {activeDrag.itemName}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>
    </ActiveDragCtx.Provider>
  );
}
