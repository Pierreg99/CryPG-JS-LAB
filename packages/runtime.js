export function runtime(g=globalThis){if(g.Deno?.version)return 'deno';if(g.Bun?.version)return 'bun';if(g.process?.versions?.node)return 'node';return 'browser';}
