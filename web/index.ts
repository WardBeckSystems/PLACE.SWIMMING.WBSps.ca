/*! Copyright (c) 2016 Tony Kuzub, contributor and maintainer (i@like.audio). Licensed under the Apache License, Version 2.0 (http://www.apache.org/licenses/LICENSE-2.0). Ward-Beck Systems is a trademark (Ward-Beck.com - Ward-Beck.ca). */
/**
 * SWIMMING (SPORTS ▸ SWIMMING): a 50 m pool in its natatorium. The pool goes across the screen, with eight lanes, the
 * blocks at the two ends, and the stands along the two long sides. The listener is above the middle of the pool (the
 * microphone on the wire) and faces the far stands.
 *
 *   where a position stands   Panned as in the ARENA, around the listener. The distance is how LATE (30 × 16 m at
 *                             343 m/s, at most about 90 milliseconds; shown while it moves) and how much of the hall (tiled and
 *                             live: a long reverb, more when farther out) it is heard.
 *   how tall it stands        How loud (flat = OFF … +10 decibels).
 *
 * Home positions: eight swimmers in the middle of a race, one in each lane, the starter at the end, then the stands.
 * Drag a swimmer down the lane. The TAP mixes (SUB MODULE - ENGINE.PLACE.WBSps.ca/rust/venues, /api/swimming) to wbs-swimming-mix.
 * The rack, the faces and the hand are the venue kit (src/modules/venue, with sport.ts, the common part of the
 * sports). This file is the place.
 *
 * Why: the user asked for it (user, 2026-12-08: "a gaggle of sports venues").
 *
 * Why a separate file: each place is its own module repository. Used by: src/app.ts (SwimmingView).
 */

import { PlaceView } from '../../../../src/modules/venue/view';
import type { Draw } from '../../../../src/modules/venue/set';
import { sport, rectangle, line, listener, boxStands, type Size } from '../../../../src/modules/venue/sport';

/** The size of the place: drawing half sizes, centre and real metres. */
const SIZE: Size = { halfAcross: 12, halfAhead: 6.4, centreAhead: 10, real: [30, 16] };
/** The pool: 50 × 25 m (drawing metres, 30 m = 12), eight lanes of 2.5 m, with one more lane width on each side. */
const SCALE = SIZE.halfAcross / 30, POOL_HALF_LENGTH = 25 * SCALE, POOL_HALF_WIDTH = 12.5 * SCALE, LANE = 2.5 * SCALE;
/** How far along its lane each swimmer is at the start (pan across). */
const RACE = [0.1, -0.05, 0.2, 0, 0.15, -0.1, 0.05, 0.12];
/** Gives home position `positionIndex`: the swimmers, the starter, then the stands. */
const home = (positionIndex: number): [number, number] => {
  if (positionIndex < 8) return [RACE[positionIndex], -0.55 + 0.157 * positionIndex];
  if (positionIndex === 8) return [-0.82, 0.4];
  const seatIndex = positionIndex - 9;
  return [-0.45 + 0.3 * Math.floor(seatIndex / 2), seatIndex % 2 === 0 ? 0.88 : -0.88];
};

/** The SWIMMING place. Why: the venue kit draws and pans from it. */
export const SWIMMING = sport(SIZE, {
  key: 'swimming', name: 'SWIMMING', cameraHeight: 11, cameraDepth: 8, hmax: 3, radius: 0.36,
  fit: [[-SIZE.halfAcross * 1.15, 0, SIZE.centreAhead], [SIZE.halfAcross * 1.15, 0, SIZE.centreAhead], [0, 4, SIZE.centreAhead + SIZE.halfAhead * 1.4], [0, 0, SIZE.centreAhead - SIZE.halfAhead * 1.3]],
  home,
  drawFloor: (draw: Draw) => {
    const { polygon: polygon } = draw;
    // The stands along the long sides, the tiled deck, the pool.
    boxStands(draw, SIZE, 1.08, 1.4, 5, 0.6);
    polygon(rectangle(0, SIZE.centreAhead, 2 * SIZE.halfAcross * 1.04, 2 * SIZE.halfAhead * 1.04), '#d9dde0');
    polygon(rectangle(0, SIZE.centreAhead, 2 * POOL_HALF_LENGTH + 0.3, 2 * POOL_HALF_WIDTH + 0.3), '#f0f2f3', '#aab');
    polygon(rectangle(0, SIZE.centreAhead, 2 * POOL_HALF_LENGTH, 2 * POOL_HALF_WIDTH), '#2a7fb8');
    // The lane lines on the bottom, the lane ropes (red at the ends, blue and white in the middle).
    for (let laneIndex = 0; laneIndex < 10; laneIndex++) {
      const laneDepth = SIZE.centreAhead - POOL_HALF_WIDTH + LANE * (laneIndex + 0.5);
      line(draw, [[-POOL_HALF_LENGTH + 2 * SCALE, 0.001, laneDepth], [POOL_HALF_LENGTH - 2 * SCALE, 0.001, laneDepth]], 'rgba(10,30,70,0.45)', 2);
      line(draw, [[-POOL_HALF_LENGTH + 2 * SCALE, 0.001, laneDepth - 0.3 * SCALE], [-POOL_HALF_LENGTH + 2 * SCALE, 0.001, laneDepth + 0.3 * SCALE]], 'rgba(10,30,70,0.45)', 2);
      line(draw, [[POOL_HALF_LENGTH - 2 * SCALE, 0.001, laneDepth - 0.3 * SCALE], [POOL_HALF_LENGTH - 2 * SCALE, 0.001, laneDepth + 0.3 * SCALE]], 'rgba(10,30,70,0.45)', 2);
    }
    for (let ropeIndex = 1; ropeIndex < 10; ropeIndex++) {
      const ropeDepth = SIZE.centreAhead - POOL_HALF_WIDTH + LANE * ropeIndex;
      line(draw, [[-POOL_HALF_LENGTH, 0.02, ropeDepth], [-POOL_HALF_LENGTH + 5 * SCALE, 0.02, ropeDepth]], '#c8102e', 2);
      line(draw, [[-POOL_HALF_LENGTH + 5 * SCALE, 0.02, ropeDepth], [POOL_HALF_LENGTH - 5 * SCALE, 0.02, ropeDepth]], 'rgba(255,255,255,0.8)', 1.5);
      line(draw, [[POOL_HALF_LENGTH - 5 * SCALE, 0.02, ropeDepth], [POOL_HALF_LENGTH, 0.02, ropeDepth]], '#c8102e', 2);
    }
    // The blocks at the two ends, one for each lane.
    for (let laneIndex = 1; laneIndex <= 8; laneIndex++) {
      const laneDepth = SIZE.centreAhead - POOL_HALF_WIDTH + LANE * (laneIndex + 0.5);
      for (const blockAcross of [-POOL_HALF_LENGTH - 0.15, POOL_HALF_LENGTH + 0.15]) polygon(rectangle(blockAcross, laneDepth, 0.3, 0.3, 0.35), '#eee', '#888');
    }
    listener(draw, 0, SIZE.centreAhead, SIZE.centreAhead + SIZE.halfAhead * 1.1, 0.03);
  },
}, 1.12, 4);

/** The SWIMMING view: the venue kit with this place. Why: src/app.ts builds it. */
export class SwimmingView extends PlaceView {
  constructor(element: HTMLElement) {
    super(element, SWIMMING, 'M456 SWIMMING: the 50 m pool, the listener over the middle of the pool. The angle round it is where it is heard from, how far away how late and how much of the hall, how tall how loud. Drag a column to move it, drag its top (or the wheel) for its level');
  }
}
