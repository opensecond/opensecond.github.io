// Ids for SVG <defs> that stay unique however many drawings share a page.
let counter = 0;

export function nextUid(prefix: string): string {
  counter += 1;
  return `${prefix}-${counter.toString(36)}`;
}
