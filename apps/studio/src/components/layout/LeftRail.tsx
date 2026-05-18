import React from 'react';
import { Apis, Branch, Info, Models, Pages, Settings, Theme } from '../../icons';
import { useStudioStore } from '../../store';
import type { Section } from '../../types';

const NAV_ITEMS: { key: Section; label: string; Icon: React.ComponentType<{ size?: number }> }[] = [
  { key: 'pages',  label: 'Pages',  Icon: Pages  },
  { key: 'models', label: 'Models', Icon: Models },
  { key: 'apis',   label: 'APIs',   Icon: Apis   },
  { key: 'theme',  label: 'Theme',  Icon: Theme  },
];

export function LeftRail() {
  const section    = useStudioStore(s => s.section);
  const setSection = useStudioStore(s => s.setSection);

  return (
    <nav className="left-rail">
      {NAV_ITEMS.map(({ key, label, Icon }) => (
        <button
          key={key}
          className={`rail-btn${section === key ? ' active' : ''}`}
          onClick={() => setSection(key)}
          title={label}
        >
          <Icon size={18} />
        </button>
      ))}

      <div className="rail-divider" />
      <button className="rail-btn" title="Branch"><Branch size={18} /></button>
      <button className="rail-btn" title="Settings"><Settings size={18} /></button>
      <div className="rail-spacer" />
      <button className="rail-btn" title="Info"><Info size={18} /></button>
    </nav>
  );
}
