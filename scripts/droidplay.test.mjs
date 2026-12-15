// DroidPlay Core's Game Status table: Playable rows verified, In-game experimental, the rest left out.
import assert from 'node:assert';
import { droidplayGames } from './build.mjs';

const readme = `## Game Status

| Tier | What has been shown |
|---|---|
| **Playable – minor issues** through *a named stretch* | ... |

| Game | Device | State |
|---|---|---|
| Pokémon Brilliant Diamond 1.3.0 | Ayn Odin 2 | Playable – minor issues through Eterna City |
| Bayonetta 2 1.0 | OnePlus Pad 3 | In-game: 60 fps |
| The Binding of Isaac: Afterbirth+ 1.7.9b | POCO X5 5G | Boots: runs |
| The Legend of Zelda: Tears of the Kingdom 1.4.3 | Samsung Galaxy S25 Edge | In-game, blocked: under half |
| **Mario Kart World 1.8.0 (Switch 2)** | OnePlus Pad 3 | **In-game** (2026-11-11) |
| **The Legend of Zelda: Ocarina of Time v131072 (Switch 2)** | Z Fold 8 | **Playable – major issues** through Kokiri |
| Danganronpa V3 Anniversary Edition 1.0.2 | POCO X5 5G | Menus: boots |

† Tested before …
| Not | a | row |
`;
assert.deepStrictEqual(droidplayGames(readme), [
  { title: 'Pokémon Brilliant Diamond', platform: 'switch', status: 'verified' },
  { title: 'Bayonetta 2', platform: 'switch', status: 'experimental' },
  { title: 'Mario Kart World', platform: 'switch2', status: 'experimental' },
  { title: 'The Legend of Zelda: Ocarina of Time', platform: 'switch2', status: 'verified' },
]);
console.log('droidplay.test: ok');
