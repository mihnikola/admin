import Constants from "expo-constants";

import { atelier } from "./atelier";
import { gentleman } from "./gentleman";
import type { Brand, BrandId } from "./types";

export const brands: Record<BrandId, Brand> = { gentleman, atelier };

/**
 * Active brand, chosen per build: `EXPO_PUBLIC_BRAND=atelier` (in `.env`, shell or `eas build` env)
 * → app.config.ts `extra.brand`. Unknown or missing → gentleman.
 */
const requested = Constants.expoConfig?.extra?.brand as string | undefined;
export const brand: Brand = (requested && brands[requested as BrandId]) || gentleman;

export type { Brand, BrandDetails, BrandLogo, BrandId, DisplayStyle, Palette, Radii, Shadows, Typography } from "./types";
