import { useEffect } from 'react';
import { EMPTY_CONFIG } from '../data';
import { useProjectService, usePageService, useConfigService } from '../services';
import { useStudioStore } from '../store';

export function useDataLoader() {
  const projectSvc = useProjectService();
  const pageSvc    = usePageService();
  const configSvc  = useConfigService();

  const setProjectId = useStudioStore(s => s.setProjectId);
  const setPages     = useStudioStore(s => s.setPages);
  const setConfig    = useStudioStore(s => s.setConfig);
  const projectId    = useStudioStore(s => s.projectId);
  const pageKey      = useStudioStore(s => s.pageKey);

  useEffect(() => {
    let active = true;
    projectSvc.list().then(projects => {
      if (active && projects.length > 0) setProjectId(projects[0].id);
    });
    return () => { active = false; };
  }, [projectSvc, setProjectId]);

  useEffect(() => {
    if (!projectId) return;
    let active = true;
    pageSvc.listByProject(projectId).then(pages => {
      if (active) setPages(pages);
    });
    return () => { active = false; };
  }, [projectId, pageSvc, setPages]);

  useEffect(() => {
    if (!projectId || !pageKey) {
      setConfig(EMPTY_CONFIG);
      return;
    }
    let active = true;
    configSvc.get(projectId, pageKey).then(result => {
      if (active) setConfig(result ?? EMPTY_CONFIG);
    });
    return () => { active = false; };
  }, [projectId, pageKey, configSvc, setConfig]);
}
