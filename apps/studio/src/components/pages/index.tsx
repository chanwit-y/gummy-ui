import React from 'react';
import { Pages, Plus } from '../../icons';
import { usePageService } from '../../services';
import { useStudioStore } from '../../store';
import { PageCard } from './PageCard';

export function PagesListPage() {
  const pages     = useStudioStore(s => s.pages);
  const projectId = useStudioStore(s => s.projectId);
  const setPages  = useStudioStore(s => s.setPages);
  const openPage  = useStudioStore(s => s.openPage);
  const pageSvc   = usePageService();

  async function handleNewPage() {
    if (!projectId) return;
    const name  = prompt('Page name:');
    const route = prompt('Route path:');
    if (!name || !route) return;
    const page = await pageSvc.create(projectId, { name, route });
    setPages([...pages, page]);
    openPage(page.key);
  }

  async function handleDeletePage(pageKey: string) {
    if (!projectId) return;
    if (!confirm('Delete this page?')) return;
    await pageSvc.remove(projectId, pageKey);
    setPages(pages.filter(p => p.key !== pageKey));
  }

  async function handleDuplicatePage(sourceKey: string, sourceName: string) {
    if (!projectId) return;
    const newName = prompt('Name for the copy:', `${sourceName} (copy)`);
    if (!newName) return;
    const page = await pageSvc.duplicate(projectId, sourceKey, newName);
    setPages([...pages, page]);
  }

  return (
    <div className="pages-list">
      <div className="pages-list-header">
        <Pages size={20} style={{ color: 'var(--accent)' }} />
        <h1 className="pages-list-title">Pages</h1>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 12, color: 'var(--muted)' }}>{pages.length} pages total</div>
        <button className="btn primary" onClick={handleNewPage}><Plus size={13} />New Page</button>
      </div>
      <div className="pages-grid">
        {pages.map(page => (
          <PageCard
            key={page.key}
            page={page}
            onOpen={() => openPage(page.key)}
            onDelete={() => handleDeletePage(page.key)}
            onDuplicate={() => handleDuplicatePage(page.key, page.name)}
          />
        ))}
      </div>
    </div>
  );
}
