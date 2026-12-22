// The English and German versions of a page are matched to the French one by
// position: photos and layout are set once, in French. These helpers say when
// a translation no longer matches, so the wrong photo is never shown.
// Used by src/lib/content.ts and scripts/check-content.mjs.

// The list each block type really uses. The CMS form can leave stray empty
// lists on other block types, which are ignored.
/** @type {Record<string, 'items' | 'members' | undefined>} */
export const LIST_KEY = { cards: 'items', quotes: 'items', events: 'items', galleries: 'items', team: 'members' }

/**
 * True when both versions have the same blocks, in the same order.
 * @param {any[]} french
 * @param {any[]} other
 */
export function sameBlocks(french, other) {
  return french.length === other.length && french.every((block, i) => block.type === other[i].type)
}

/**
 * True when a block's list has as many items as the French one and, for a
 * team, the same people in the same order (names are not translated).
 * @param {any} french
 * @param {any} other
 */
export function sameList(french, other) {
  const key = LIST_KEY[french.type]
  if (!key) return true
  const a = french[key] ?? []
  const b = other[key] ?? []
  if (a.length !== b.length) return false
  return key !== 'members' || a.every((/** @type {any} */ m, /** @type {number} */ i) => (m.name ?? '') === (b[i].name ?? ''))
}
