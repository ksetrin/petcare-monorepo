import LokiJSAdapter from '@nozbe/watermelondb/adapters/lokijs';
import { schema, createDatabase } from '@petcare/core';

const LokiJSAdapterConstructor = (LokiJSAdapter as any).default || LokiJSAdapter;

const adapter = new LokiJSAdapterConstructor({
  schema,
  useWebWorker: false,
  useIncrementalIndexedDB: true,
  onQuotaExceededError: (error: Error) => {
    console.error('WatermelonDB: Превышена квота памяти браузера', error);
  },
});

export const database = createDatabase(adapter);
