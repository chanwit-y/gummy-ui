'use client';

import React, { useEffect } from 'react';
import { AiPanel } from './components/ai';
import { Canvas, CanvasDndProvider } from './components/canvas';
import { Drawer } from './components/drawer';
import { Header } from './components/layout/Header';
import { LeftRail } from './components/layout/LeftRail';
import { ApisMasterPage, ModelsMasterPage, ThemePage } from './components/master';
import { PagesListPage } from './components/pages';
import { Palette } from './components/palette';
import { PropertiesPanel } from './components/properties';
import { useDataLoader } from './hooks/useDataLoader';
import { Sparkles } from './icons';
import { useStudioStore } from './store';

export function App() {
  useDataLoader();

  const theme    = useStudioStore(s => s.theme);
  const section  = useStudioStore(s => s.section);
  const pageKey  = useStudioStore(s => s.pageKey);
  const setAiOpen = useStudioStore(s => s.setAiOpen);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const showPagesList = section === 'pages' && !pageKey;
  const showCanvas    = section === 'pages' && !!pageKey;

  return (
    <div className="app">
      <Header />

      <div className="workspace">
        <LeftRail />

        {showPagesList ? (
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <PagesListPage />
          </div>
        ) : section === 'apis' ? (
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <ApisMasterPage />
          </div>
        ) : section === 'models' ? (
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <ModelsMasterPage />
          </div>
        ) : section === 'theme' ? (
          <div style={{ gridColumn: 'span 3', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <ThemePage />
          </div>
        ) : showCanvas ? (
          <CanvasDndProvider>
            <Palette />
            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <Canvas />
              <Drawer />
            </div>
            <PropertiesPanel />
          </CanvasDndProvider>
        ) : null}
      </div>

      <button className="ai-fab" onClick={() => setAiOpen(true)}>
        <Sparkles size={15} />
        AI Assistant
      </button>

      <AiPanel />
    </div>
  );
}
