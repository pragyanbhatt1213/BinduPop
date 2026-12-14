import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppHref,
  detectSwipeAction,
  formatArtworkMeta,
  generateDotRing,
  wrapIndex,
} from './gallery';

test('generateDotRing places all dots strictly outside the mirror circle', () => {
  const center = 300;
  const photoRadius = 255;
  const ringRadius = 282;
  const dots = generateDotRing({ center, radius: ringRadius, count: 40 });

  assert.equal(dots.length, 40);
  for (const dot of dots) {
    const distance = Math.hypot(dot.cx - center, dot.cy - center);
    assert.ok(
      distance > photoRadius + dot.r,
      `dot ${dot.index} at distance ${distance} must stay outside photo radius ${photoRadius}`
    );
  }
});

test('wrapIndex wraps forward and backward across gallery bounds', () => {
  assert.equal(wrapIndex(0, -1, 4), 3);
  assert.equal(wrapIndex(3, 1, 4), 0);
  assert.equal(wrapIndex(1, 2, 4), 3);
  assert.equal(wrapIndex(2, -5, 4), 1);
  assert.equal(wrapIndex(0, 1, 0), 0);
});

test('detectSwipeAction identifies left, right, downward close, and short taps', () => {
  assert.equal(detectSwipeAction(200, 300, 120, 308), 'next');
  assert.equal(detectSwipeAction(120, 300, 210, 294), 'prev');
  assert.equal(detectSwipeAction(200, 200, 205, 310), 'close');
  assert.equal(detectSwipeAction(200, 200, 212, 208), null);
});

test('formatArtworkMeta preserves placeholders cleanly', () => {
  assert.equal(formatArtworkMeta('[SIZE]', '[PRICE]'), '[SIZE], [PRICE].');
});

test('buildWhatsAppHref handles placeholder vs real phone numbers', () => {
  assert.equal(buildWhatsAppHref('[WHATSAPP NUMBER]'), 'https://wa.me/');
  assert.equal(buildWhatsAppHref('+91 98765 43210'), 'https://wa.me/919876543210');
});
