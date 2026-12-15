// A project that is gone (404) or blocked (451, DMCA) is left out; it never stops the build.
import assert from 'node:assert';
import { ports } from './build.mjs';

const release = { tag_name: 'v1', published_at: '2026-01-01T00:00:00Z', assets: [{ name: 'game-windows-x64.zip' }] };
const answer = (status, body) => ({ ok: status === 200, status, json: async () => body });
globalThis.fetch = async (url) => {
  const [, repo, rest = ''] = url.match(/repos\/([^/]+\/[^/?]+)(.*)/);
  if (repo === 'x/blocked') return answer(451);
  if (repo === 'x/gone') return answer(404);
  if (repo === 'x/no-releases') return rest.startsWith('/releases/latest') ? answer(404) : answer(200, rest ? [] : {});
  return answer(200, release);
};

const entry = (repo) => ({ games: [{ title: repo }], platform: 'pc', method: 'recomp', project: repo, url: `https://github.com/${repo}`, repo });
const out = await ports(['x/ok', 'x/blocked', 'x/gone', 'x/no-releases'].map(entry));
assert.deepStrictEqual(out.map((port) => port.project), ['x/ok', 'x/no-releases']);
assert.deepStrictEqual(out[0].hosts, ['windows-x64']);
// extraHosts adds what a release file does not name.
const [extra] = await ports([{ ...entry('x/ok'), extraHosts: ['linux-x64'] }]);
assert.deepStrictEqual(extra.hosts, ['linux-x64', 'windows-x64']);
console.log('ports.test: ok');
