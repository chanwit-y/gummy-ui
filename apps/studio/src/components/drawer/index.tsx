import React from 'react';
import { Chevron, Up } from '../../icons';
import { useStudioStore } from '../../store';
import type { DrawerTab } from '../../types';
import { JsonView } from './JsonView';
import { PreviewPane } from './PreviewPane';
import { PROBLEMS_COUNT, ProblemsPane } from './ProblemsPane';

const TABS: { key: DrawerTab; label: string; count?: number }[] = [
  { key: 'preview',  label: 'Live Preview' },
  { key: 'json',     label: 'JSON' },
  { key: 'problems', label: 'Problems', count: PROBLEMS_COUNT },
];

export function Drawer() {
  const drawerOpen = useStudioStore(s => s.drawerOpen);
  const drawerTab  = useStudioStore(s => s.drawerTab);
  const config     = useStudioStore(s => s.config);
  const toggleDrawer  = useStudioStore(s => s.toggleDrawer);
  const setDrawerTab  = useStudioStore(s => s.setDrawerTab);

  return (
    <div className={`drawer${drawerOpen ? ' expanded' : ' collapsed'}`}>
      <div className="drawer-tabs">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`drawer-tab${drawerTab === t.key ? ' active' : ''}`}
            onClick={() => setDrawerTab(t.key)}
          >
            {t.label}
            {t.count !== undefined && t.count > 0 && (
              <span className="tab-count" style={{ background: 'var(--warn-soft)', color: 'var(--warn)' }}>
                {t.count}
              </span>
            )}
          </button>
        ))}
        <div className="drawer-tabs-spacer" />
        <button className="drawer-toggle" onClick={toggleDrawer} title={drawerOpen ? 'Collapse' : 'Expand'}>
          {drawerOpen ? <Up size={13} /> : <Chevron size={13} />}
        </button>
      </div>
      {drawerOpen && (
        <div className="drawer-body">
          {drawerTab === 'json'     && <JsonView config={config} />}
          {drawerTab === 'preview'  && <PreviewPane config={config} />}
          {drawerTab === 'problems' && <ProblemsPane />}
        </div>
      )}
    </div>
  );
}
