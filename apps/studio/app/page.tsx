'use client';

import { App } from '../src/App';
import { FetchStorageAdapter } from '../src/repositories/adapters/fetch.adapter';
import { RepositoryProvider } from '../src/repositories/context';
import { ServiceProvider } from '../src/services';

const adapter = new FetchStorageAdapter();

export default function Page() {
  return (
    <RepositoryProvider adapter={adapter}>
      <ServiceProvider adapter={adapter}>
        <App />
      </ServiceProvider>
    </RepositoryProvider>
  );
}
