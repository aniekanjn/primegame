// Sharing pictures (invite card, game card, rank card): the card's DOM becomes
// a PNG with html-to-image; Share uses navigator.share with the file when the
// phone can, else the picture is saved.
import { toBlob } from 'html-to-image';

const keep = (n: HTMLElement) => !(n instanceof HTMLElement && n.hasAttribute('data-noexport'));

/**
 * Renders a card to a PNG. With `frame` the card sits centred on a canvas of
 * that size (1080 × 1350 for the invite picture), on `bg`; else it is drawn
 * `width` px wide at its own shape.
 */
export async function cardPng(
  node: HTMLElement,
  opts: { width?: number; frame?: { w: number; h: number; bg: string } } = {},
): Promise<Blob | null> {
  const w = node.offsetWidth || 1;
  try {
    if (!opts.frame) return await toBlob(node, { pixelRatio: (opts.width ?? 1080) / w, filter: keep });
    const { w: fw, h: fh, bg } = opts.frame;
    const inner = Math.round(fw * 0.9);
    const img = await toBlob(node, { pixelRatio: inner / w, filter: keep });
    if (!img) return null;
    const bmp = await createImageBitmap(img);
    const c = document.createElement('canvas');
    c.width = fw;
    c.height = fh;
    const g = c.getContext('2d')!;
    g.fillStyle = bg;
    g.fillRect(0, 0, fw, fh);
    const h = Math.min(bmp.height, fh * 0.94);
    const scale = h / bmp.height;
    g.drawImage(bmp, (fw - bmp.width * scale) / 2, (fh - h) / 2, bmp.width * scale, h);
    return await new Promise((res) => c.toBlob(res, 'image/png'));
  } catch {
    return null;
  }
}

export function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/** 'shared' | 'saved' (no file sharing here: the picture was downloaded) | 'cancelled' | 'failed' */
export async function sharePng(blob: Blob | null, name: string, text: string, url?: string) {
  if (!blob) return 'failed' as const;
  const file = new File([blob], name, { type: 'image/png' });
  const data: ShareData = { files: [file], text: url ? `${text} ${url}` : text };
  if (navigator.canShare?.(data)) {
    try {
      await navigator.share(data);
      return 'shared' as const;
    } catch (e) {
      if ((e as Error)?.name === 'AbortError') return 'cancelled' as const;
    }
  }
  download(blob, name);
  return 'saved' as const;
}

/** Text + link through the share sheet. false when the phone has none (or the player closed it). */
export async function shareText(text: string, url: string): Promise<boolean> {
  if (!navigator.share) return false;
  try {
    await navigator.share({ text, url });
    return true;
  } catch {
    return false;
  }
}

export async function copy(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const t = document.createElement('textarea');
    t.value = text;
    t.style.position = 'fixed';
    t.style.opacity = '0';
    document.body.appendChild(t);
    t.select();
    const ok = document.execCommand('copy');
    t.remove();
    return ok;
  }
}
