export { CanvasDndProvider } from './CanvasDndProvider';

import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, rectSortingStrategy } from '@dnd-kit/sortable';
import { useConfigService } from '../../services';
import { useStudioStore } from '../../store';
import { SortableBinCell } from './SortableBinCell';
import { CanvasToolbar } from './Toolbar';

function DroppableContainer({ name, contextData, children }: {
  name: string;
  contextData?: string;
  children: React.ReactNode;
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `container::${name}`,
    data: { source: 'container', containerName: name },
  });

  return (
    <div className="container-frame">
      <div className="container-frame-header">
        <span className="container-frame-name">{name}</span>
        <span style={{ fontSize: 10, color: 'var(--muted)', marginLeft: 'auto' }}>
          context: {contextData}
        </span>
      </div>
      <div
        ref={setNodeRef}
        className={`container-frame-body${isOver ? ' drop-over' : ''}`}
      >
        {children}
      </div>
    </div>
  );
}

export function Canvas() {
  const configSvc     = useConfigService();
  const config        = useStudioStore(s => s.config);
  const setConfig     = useStudioStore(s => s.setConfig);
  const bp            = useStudioStore(s => s.bp);
  const selectedId    = useStudioStore(s => s.selectedId);
  const setSelectedId = useStudioStore(s => s.setSelectedId);

  const firstContainerName = config.containers[0]?.name ?? 'canvas';

  function handleDeleteBin(containerName: string, binId: string) {
    setConfig(configSvc.removeBin(config, containerName, binId));
    if (selectedId === binId) setSelectedId(null);
  }

  return (
    <div className="canvas-wrapper">
      <CanvasToolbar containerName={firstContainerName} />

      <div className="canvas-scroll" onClick={() => setSelectedId(null)}>
        {config.containers.map(container => (
          <DroppableContainer
            key={container.name}
            name={container.name}
            contextData={container.contextData}
          >
            <SortableContext
              items={container.bins.map(b => b.id)}
              strategy={rectSortingStrategy}
            >
              <div className="grid12">
                {container.bins.map(bin => (
                  <SortableBinCell
                    key={bin.id}
                    bin={bin}
                    bp={bp}
                    containerName={container.name}
                    selected={selectedId === bin.id}
                    onSelect={() => setSelectedId(bin.id)}
                    onDelete={() => handleDeleteBin(container.name, bin.id)}
                  />
                ))}
              </div>
            </SortableContext>
          </DroppableContainer>
        ))}
      </div>
    </div>
  );
}
