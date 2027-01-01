import manifest from './restaurant-release.json';
import { acceptedRestaurantRelease } from './restaurant-release-gate.mjs';
export const restaurantRelease = acceptedRestaurantRelease(manifest.release);
