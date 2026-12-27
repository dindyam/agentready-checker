// AgentReady browser runtime: loads the published manifest and network,
// validates the front agent, and registers the local check_site action.
// No keys are collected; a caller runtime supplies its own router/BYOK.
window.AgentReadyRuntime = {
  async load(base = location.href) {
    const manifest = await (await fetch(new URL('agent-manifest.json', base))).json();
    const entry = manifest.networks[0];
    const network = await (await fetch(new URL(entry.hocon, base))).json();
    const front = network.tools.find(t => t.name === entry.front_man);
    if (!front) throw new Error('Front agent missing from network');
    return { manifest, network, front };
  },
  actions: [{ name: 'check_site', purpose: 'Run the eight AgentReady checks on a URL', effect: 'read-only', parameters: { type: 'object', properties: { url: { type: 'string' } }, required: ['url'] } }]
};
