export interface DotPoint {
  cx: number;
  cy: number;
  r: number;
  color: string;
  index: number;
}

export interface DotRingOptions {
  center?: number;
  radius?: number;
  count?: number;
  palette?: readonly string[];
}

export const HERO_DOT_PALETTE = [
  '#E85D75', // coral
  '#F2B705', // marigold
  '#16A085', // teal
  '#9B7EDE', // lilac
  '#2E86DE', // cobalt sky
] as const;

export function generateDotRing(options: DotRingOptions = {}): DotPoint[] {
  const center = options.center ?? 300;
  const radius = options.radius ?? 282;
  const count = options.count ?? 40;
  const palette = options.palette && options.palette.length > 0 ? options.palette : HERO_DOT_PALETTE;
  const sizes = [4.5, 2.8, 5.2, 2.8];

  const dots: DotPoint[] = [];
  for (let i = 0; i < count; i += 1) {
    // Start at top (-PI/2) and step clockwise around the mirror
    const angle = -Math.PI / 2 + (i / count) * Math.PI * 2;
    const cx = Math.round((center + Math.cos(angle) * radius) * 100) / 100;
    const cy = Math.round((center + Math.sin(angle) * radius) * 100) / 100;
    const r = sizes[i % sizes.length];
    const color = palette[i % palette.length];
    dots.push({ cx, cy, r, color, index: i });
  }
  return dots;
}

export function wrapIndex(current: number, delta: number, total: number): number {
  if (total <= 0) {
    return 0;
  }
  return (((current + delta) % total) + total) % total;
}

export type SwipeAction = 'prev' | 'next' | 'close' | null;

export function detectSwipeAction(
  startX: number,
  startY: number,
  endX: number,
  endY: number,
  threshold = 48
): SwipeAction {
  const dx = endX - startX;
  const dy = endY - startY;

  if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) >= threshold) {
    return dx < 0 ? 'next' : 'prev';
  }

  if (dy >= threshold * 1.5 && Math.abs(dy) > Math.abs(dx)) {
    return 'close';
  }

  return null;
}

export function formatArtworkMeta(size: string, price: string): string {
  return `${size}, ${price}.`;
}

export function buildWhatsAppHref(rawNumber: string): string {
  const trimmed = rawNumber.trim();
  if (!trimmed || trimmed.startsWith('[')) {
    return 'https://wa.me/';
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits ? `https://wa.me/${digits}` : 'https://wa.me/';
}
