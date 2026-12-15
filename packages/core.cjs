// CommonJS bridge intentionally asynchronous; works without require(ESM) flags.
module.exports.load = () => import('./core.js');
