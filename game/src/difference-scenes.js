// All spot-the-difference scenes, in play order.
import { harborScene } from './scene-harbor-difference.js';
import { gardenScene } from './scene-garden-difference.js';
import { marketScene } from './scene-market-difference.js';
import { cabinScene } from './scene-cabin-difference.js';

export const differenceScenes = [harborScene, gardenScene, marketScene, cabinScene];

// Which unfound difference (if any) sits under a click on either picture?
export function differenceAtPoint(scene, foundSet, x, y) {
  let best = null;
  let bestDist = Infinity;
  scene.differences.forEach((difference, index) => {
    if (foundSet.has(index)) return;
    const dist = Math.hypot(difference.x - x, difference.y - y);
    if (dist <= difference.r + 8 && dist < bestDist) {
      best = index; bestDist = dist;
    }
  });
  return best;
}

export function firstUnfoundDifference(scene, foundSet) {
  return scene.differences.findIndex((_, index) => !foundSet.has(index));
}
