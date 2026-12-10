/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * SWIMMING (SPORTS ▸ SWIMMING; user, 2026-12-08: "a gaggle of sports venues"): a 50 m pool in its natatorium, the
 * pool across the screen, eight lanes, the blocks at both ends, the stands along both long sides; the listener over the
 * middle of the pool (the mic on the wire) facing the far stands.
 *
 *   where a position stands   panned as the ARENA round the listener; how far away it stands is how LATE (30 × 16 m
 *                             at 343 m/s, up to about 90 ms; shown while it is moved) and how much of the hall
 *                             (tiled and live: a long reverb, more the further out)
 *   how tall it stands        how loud (flat = OFF … +10 dB)
 *
 * Home: eight swimmers mid-race, a lane each, the starter at the end, then the stands. Drag a swimmer down the lane.
 * The TAP mixes (PLACE.STAGE.WBSps.ca/rust/venues, /api/swimming) to wbs-swimming-mix. The rack, the faces and the
 * hand are the venue kit (src/modules/venue, the sports' common part sport.ts): this is the place.
 */

import { PlaceView } from '../../src/modules/venue/view';
import type { Draw } from '../../src/modules/venue/set';
import { sport, rect, line, listener, boxStands, type Size } from '../../src/modules/venue/sport';

const S: Size = { A: 12, B: 6.4, ZC: 10, real: [30, 16] };
/** the pool: 50 × 25 m (drawing metres, 30 m = 12), eight lanes of 2.5 m inside a lane each side */
const K = S.A / 30, PX = 25 * K, PZ = 12.5 * K, LANE = 2.5 * K;
const RACE = [0.1, -0.05, 0.2, 0, 0.15, -0.1, 0.05, 0.12];
const home = (n: number): [number, number] => {
  if (n < 8) return [RACE[n], -0.55 + 0.157 * n];
  if (n === 8) return [-0.82, 0.4];
  const k = n - 9;
  return [-0.45 + 0.3 * Math.floor(k / 2), k % 2 === 0 ? 0.88 : -0.88];
};

export const SWIMMING = sport(S, {
  key: 'swimming', name: 'SWIMMING', camY: 11, z0: 8, hmax: 3, r: 0.36,
  fit: [[-S.A * 1.15, 0, S.ZC], [S.A * 1.15, 0, S.ZC], [0, 4, S.ZC + S.B * 1.4], [0, 0, S.ZC - S.B * 1.3]],
  home,
  drawFloor: (d: Draw) => {
    const { poly, c } = d;
    // the stands along the long sides, the tiled deck, the pool
    boxStands(d, S, 1.08, 1.4, 5, 0.6);
    poly(rect(0, S.ZC, 2 * S.A * 1.04, 2 * S.B * 1.04), '#d9dde0');
    poly(rect(0, S.ZC, 2 * PX + 0.3, 2 * PZ + 0.3), '#f0f2f3', '#aab');
    poly(rect(0, S.ZC, 2 * PX, 2 * PZ), '#2a7fb8');
    // the lane lines on the bottom, the lane ropes (red at the ends, the middle blue and white)
    for (let k = 0; k < 10; k++) {
      const z = S.ZC - PZ + LANE * (k + 0.5);
      line(d, [[-PX + 2 * K, 0.001, z], [PX - 2 * K, 0.001, z]], 'rgba(10,30,70,0.45)', 2);
      line(d, [[-PX + 2 * K, 0.001, z - 0.3 * K], [-PX + 2 * K, 0.001, z + 0.3 * K]], 'rgba(10,30,70,0.45)', 2);
      line(d, [[PX - 2 * K, 0.001, z - 0.3 * K], [PX - 2 * K, 0.001, z + 0.3 * K]], 'rgba(10,30,70,0.45)', 2);
    }
    for (let k = 1; k < 10; k++) {
      const z = S.ZC - PZ + LANE * k;
      line(d, [[-PX, 0.02, z], [-PX + 5 * K, 0.02, z]], '#c8102e', 2);
      line(d, [[-PX + 5 * K, 0.02, z], [PX - 5 * K, 0.02, z]], 'rgba(255,255,255,0.8)', 1.5);
      line(d, [[PX - 5 * K, 0.02, z], [PX, 0.02, z]], '#c8102e', 2);
    }
    // the blocks at both ends, a lane each
    for (let k = 1; k <= 8; k++) {
      const z = S.ZC - PZ + LANE * (k + 0.5);
      for (const x of [-PX - 0.15, PX + 0.15]) poly(rect(x, z, 0.3, 0.3, 0.35), '#eee', '#888');
    }
    listener(d, 0, S.ZC, S.ZC + S.B * 1.1, 0.03);
  },
}, 1.12, 4);

export class SwimmingView extends PlaceView {
  constructor(el: HTMLElement) {
    super(el, SWIMMING, 'M456 SWIMMING: the 50 m pool, the listener over the middle of the pool. The angle round it is where it is heard from, how far away how late and how much of the hall, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
