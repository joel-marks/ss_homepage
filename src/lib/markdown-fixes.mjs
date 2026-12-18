/**
 * Satteri hast plugin: undoes one specific autolink.
 *
 * "Don’t Worry, Be Happy" ends with a bare URL. The live site (plain WordPress,
 * no autolinking) renders it as text, and the address is dead (ISSUES.md #24),
 * so linking it would add a broken link. GFM would do exactly that.
 *
 * Rather than turn GFM off for the whole site, unwrap just this one link back
 * into a plain text node with the same characters.
 */
/** @import { HastPluginDefinition } from 'satteri' */

const BARE_URL = 'https://refindyourway.co.uk/solution-focused-brief-therapy-training/';

/** @returns {HastPluginDefinition} */
export function unwrapKnownBareUrl() {
  return {
    name: 'unwrap-known-bare-url',
    element: {
      filter: ['a'],
      visit(node, ctx) {
        if (node.properties?.href !== BARE_URL) return undefined;
        return { type: 'text', value: ctx.textContent(node) };
      },
    },
  };
}
