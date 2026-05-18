'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { ConfigRepository } from '../repositories/ConfigRepository';
import { PageRepository } from '../repositories/PageRepository';
import { ProjectRepository } from '../repositories/ProjectRepository';
import type { IStorageAdapter } from '../repositories/types';
import { ConfigService } from './ConfigService';
import { PageService } from './PageService';
import { ProjectService } from './ProjectService';
import type { Services } from './types';

const ServiceContext = createContext<Services | null>(null);

interface ServiceProviderProps {
  adapter: IStorageAdapter;
  children: React.ReactNode;
}

export function ServiceProvider({ adapter, children }: ServiceProviderProps) {
  const services = useMemo<Services>(() => {
    const projectRepo = new ProjectRepository(adapter);
    const pageRepo = new PageRepository(adapter);
    const configRepo = new ConfigRepository(adapter);
    return {
      project: new ProjectService(projectRepo),
      page: new PageService(pageRepo, configRepo),
      config: new ConfigService(configRepo),
    };
  }, [adapter]);

  return (
    <ServiceContext.Provider value={services}>
      {children}
    </ServiceContext.Provider>
  );
}

function useServices(): Services {
  const ctx = useContext(ServiceContext);
  if (!ctx) throw new Error('useServices must be used inside <ServiceProvider>');
  return ctx;
}

export function useProjectService() {
  return useServices().project;
}

export function usePageService() {
  return useServices().page;
}

export function useConfigService() {
  return useServices().config;
}
