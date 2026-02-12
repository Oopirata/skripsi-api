import { Server } from "./infrastructure/api/server";
import { config } from "./infrastructure/config/config";

import cluster from 'node:cluster'
import os from 'node:os'
import process from 'node:process'

if (cluster.isPrimary) {
  	for (let i = 0; i < os.availableParallelism(); i++)
    	cluster.fork()
} else {
  	const server = new Server();
    server.start({ port: config.appPort });
  	console.log(`Worker ${process.pid} started`)
}

