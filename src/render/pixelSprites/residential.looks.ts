/**
 * Canon wall and picture look tables for the tenant-room kinds, split out of
 * `residential.ts` so the enriched dollhouse draw code has room to grow under
 * the 500-line ceiling without touching this data (mirrors the
 * `food.looks.ts` / `shop.looks.ts` pattern). Imported by `residential.ts`.
 *
 * geoVariant indexes these by array position, so the ORDER and LENGTH are
 * load-bearing: the anchor is listed twice (double-weighted) so the classic
 * look stays the most common, and every wall variant holds within about 10 per
 * RGB channel of its anchor (index 0) so the night scrim and heatmap tint never
 * make a variant ambiguous. Hue varies, luminance holds. No value equals a
 * reserved state color (the residential luminance/reserved guard pins this).
 */

/** Office walls: warm cream plaster (art bible pillar: cream or warm-gray, never
 *  cool blue-gray). Anchor is the canon `warmWall` cream; the lit/unlit read is
 *  carried by the downlights and the empty-at-night scrim, not a wall swap. */
export const OFFICE_WALLS = ["#DCE9F3", "#DCE9F3", "#D9E5F5", "#D5ECF1", "#E2E7F5"];

/** Condo walls: warm home plaster, anchor double-weighted, variants within 10
 *  per channel (variety comes from the three layouts, not the wall hue). */
export const CONDO_WALLS = ["#A9BECD", "#A9BECD", "#A5BDCF", "#AEBCCA", "#A7C2D0"];

/** Condo framed-picture subjects: the same frame slot, muted and hue-varied (a
 *  portrait, a cityscape, a landscape). These are picture contents, not a wall
 *  tint, so they carry hue variety by design; they only have to stay muted and
 *  non-reserved. */
export const CONDO_PICTURES = ["#7A5A44", "#7A5A44", "#5A6E7A", "#6E7A5A"];

/** Hotel linen walls (single / double) and the suite's own warmer gold band, so
 *  the grade tell survives. Anchors double-weighted, variants within 10 per
 *  channel of each band's anchor. */
export const HOTEL_WALLS = ["#C7D9E8", "#C7D9E8", "#C9DDEB", "#C4D5E6"];
export const SUITE_WALLS = ["#A8BDD9", "#A8BDD9", "#A4C1DC", "#ACB9D5"];

/** Modern rental Studio walls: a soft warm greige, cooler and lighter than the
 *  condo's home plaster so a rented studio reads distinct from an owned condo.
 *  Anchor double-weighted, variants within 10 per channel; warm, never blue-gray. */
export const STUDIO_WALLS = ["#BED1D9", "#BED1D9", "#BAD1DB", "#C2CFD5", "#BCD3D7"];

/** Modern rental Apartment walls: a warm taupe, a touch richer than the Studio and
 *  distinct from the condo. Anchor double-weighted, variants within 10 per channel. */
export const APARTMENT_WALLS = ["#B4C4D8", "#B4C4D8", "#B0C4DC", "#B8C2D4", "#B2C6DA"];

/** Rental framed-picture subjects (Studio & Apartment): muted, hue-varied like the
 *  condo pictures (a print, a photo, a plant poster), non-reserved. */
export const RENTAL_PICTURES = ["#6E5A48", "#6E5A48", "#586A76", "#6A7658"];
