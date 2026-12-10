# PLACE.SWIMMING.WBSps.ca

The **SWIMMING** of the Ward-Beck XTM (the footer's SPORTS drop-up): like the STAGE, a place to mix in, here a 50 m pool in its natatorium: the pool across the screen, eight lanes, blocks at both ends, stands along the long sides; the listener over the middle of the pool (the mic on the wire).

| | |
|---|---|
| Where a position stands | Panned as the [ARENA](https://github.com/WardBeckSystems/PLACE.ARENA.WBSps.ca) round the listener. How far away it stands is how **late** (30 × 16 m) and how much of the tiled, live **hall** it sends. Home: eight swimmers mid-race a lane each, the starter, the stands. |
| How tall it stands | How loud: flat = OFF … +10 dB. |

The rack is ten modules: the SWIMMING eight wide (M456), the POSITION picked (M456B) and the MASTER (M477, 2.0 / 4.0 / 5.1).
`web/index.ts` is the place; the rack, faces, camera and hand are the XTM's venue kit (`src/modules/venue`, the sports'
common part `sport.ts`). The Audio Tap mixes ([PLACE.STAGE.WBSps.ca](https://github.com/WardBeckSystems/PLACE.STAGE.WBSps.ca)
`rust/venues`, `/api/swimming`) to `wbs-swimming-mix`, with its own AES67 transmitter.

Test procedure and link check: [TEST.md](TEST.md).

Copyright (c) 2016 Tony Kuzub, contributor and maintainer (1@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca).
