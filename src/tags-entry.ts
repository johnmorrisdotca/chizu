/**
 * The kinds of place (`@johnmorrisdotca/chizu/tags`): their names in English and Japanese, the kinds of any feature,
 * airport, harbour, country, region or city, and finding places by them. No map or layer is loaded by it.
 */

export type { ChizuTag, ChizuTagId } from "./tag-vocabulary.ts";
export { TAGS } from "./tag-vocabulary.ts";
export type { ChizuTaggable, FindPlacesOptions } from "./tags.ts";
export { findPlaces, placeTags } from "./tags.ts";
