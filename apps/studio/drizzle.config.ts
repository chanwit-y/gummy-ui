import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  schema:  './src/db/drizzle-schema.ts',
  out:     './drizzle',
  dbCredentials: {
    url: './studio.db',
  },
});
