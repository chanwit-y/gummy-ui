'use client';

import React, { createContext, useContext, useMemo } from 'react';
import { ConfigRepository } from './ConfigRepository';
import { PageRepository } from './PageRepository';
import { ProjectRepository } from './ProjectRepository';
import type { IStorageAdapter, Repositories } from './types';

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const RepositoryContext = createContext<Repositories | null>(null);

// ---------------------------------------------------------------------------
// Provider — inject an adapter, get all repositories
// ---------------------------------------------------------------------------

interface RepositoryProviderProps {
  adapter: IStorageAdapter;
  children: React.ReactNode;
}

export function RepositoryProvider({ adapter, children }: RepositoryProviderProps) {
  const repositories = useMemo<Repositories>(() => ({
    project: new ProjectRepository(adapter),
    page: new PageRepository(adapter),
    config: new ConfigRepository(adapter),
  }), [adapter]);

  return (
    <RepositoryContext.Provider value={repositories}>
      {children}
    </RepositoryContext.Provider>
  );
}

// ---------------------------------------------------------------------------
// Hooks
// ---------------------------------------------------------------------------

function useRepositories(): Repositories {
  const ctx = useContext(RepositoryContext);
  if (!ctx) throw new Error('useRepositories must be used inside <RepositoryProvider>');
  return ctx;
}

export function useProjectRepository() {
  return useRepositories().project;
}

export function usePageRepository() {
  return useRepositories().page;
}

export function useConfigRepository() {
  return useRepositories().config;
}
