// Shared rules for names and room codes, used by the app and every game.

const NAME_RE = /^[\p{L}\p{M}' \-’]+$/u;

/** Trims, joins spaces, then allows 1–20 letters, spaces, apostrophes and hyphens. */
export function validateName(
  raw: string,
): { ok: true; name: string } | { ok: false; error: 'empty' | 'invalid' } {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (name.length === 0) return { ok: false, error: 'empty' };
  if (name.length > 20 || !NAME_RE.test(name)) return { ok: false, error: 'invalid' };
  return { ok: true, name };
}

/** Room codes use these 31 characters only (no 0, O, 1, I or L). */
export const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

export function makeRoomCode(rand: () => number = Math.random): string {
  let s = '';
  for (let i = 0; i < 4; i++) s += CODE_ALPHABET[Math.floor(rand() * CODE_ALPHABET.length)];
  return s;
}

/** Uppercases and drops anything that can't be in a code. */
export function cleanCodeChars(raw: string): string {
  let out = '';
  for (const ch of raw.toUpperCase()) if (CODE_ALPHABET.includes(ch)) out += ch;
  return out;
}

export function normalizeCode(raw: string): string {
  return cleanCodeChars(raw).slice(0, 4);
}

/**
 * What happens when the player types or pastes `raw` into box `index`
 * of the 4-box code input. Returns the new boxes and which box to focus.
 */
export function applyCodeInput(boxes: string[], index: number, raw: string): { boxes: string[]; focus: number } {
  const next = [...boxes];
  const chars = cleanCodeChars(raw);
  if (chars.length === 0) return { boxes: next, focus: index };
  // A whole code pasted anywhere fills all four boxes.
  const start = chars.length >= 4 ? 0 : index;
  const use = chars.length >= 4 ? chars.slice(0, 4) : chars;
  let i = start;
  for (const ch of use) {
    if (i > 3) break;
    next[i] = ch;
    i++;
  }
  return { boxes: next, focus: Math.min(i, 3) };
}
