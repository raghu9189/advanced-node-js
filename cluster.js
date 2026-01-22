import { availableParallelism } from 'node:os';
import cluster from 'node:cluster';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const numCPUs = availableParallelism();

console.log(`Primary Process ID: ${process.pid}`);
const __dirname = dirname(fileURLToPath(import.meta.url));

cluster.setupPrimary({
    exec: __dirname + '/index.js'
})

for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
}

cluster.on('exit', (worker, code, signal) => {
    console.log(`Worker ${worker.process.pid} died. Spawning a new worker.`);
    console.log(`Initializing new worker...`);
    cluster.fork();
});

cluster.on('online', (worker) => {
    console.log(`Worker ${worker.process.pid} is online.`);
});