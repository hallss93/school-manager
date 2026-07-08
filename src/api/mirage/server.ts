import { createServer, Model } from 'miragejs';

import { registerClassRoutes } from './routes/classes';
import { registerSchoolRoutes } from './routes/schools';
import { runSeeds } from './seeds';

type MakeServerOptions = {
  environment?: 'development' | 'test';
};

let mirageServer: ReturnType<typeof createServer> | null = null;

export function makeServer({
  environment = 'development',
}: MakeServerOptions = {}) {
  if (mirageServer) {
    return mirageServer;
  }

  mirageServer = createServer({
    environment,

    models: {
      school: Model.extend({}),
      schoolClass: Model.extend({}),
    },

    seeds(server) {
      runSeeds(server);
    },

    routes() {
      this.namespace = '';
      this.timing = environment === 'test' ? 0 : 400;

      registerSchoolRoutes(this);
      registerClassRoutes(this);

      this.passthrough();
    },
  });

  return mirageServer;
}

export function shutdownServer() {
  mirageServer?.shutdown();
  mirageServer = null;
}
