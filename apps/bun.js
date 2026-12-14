import {route} from '../packages/api.js';Bun.serve({hostname:'127.0.0.1',port:3000,fetch:route});
