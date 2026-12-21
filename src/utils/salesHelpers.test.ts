import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatPrinterCounter,
  formatSpanishDate,
  getNextPrinterIndex,
  isExternalCheckoutConfigured,
  toggleFaqItem,
} from './salesHelpers';
import { SALES_CONFIG } from '../config/salesConfig';
import {
  BENEFITS,
  BONUSES,
  COMPLETE_PLAN_FEATURES,
  FAQ_ITEMS,
  GALLERY_ITEMS,
  METHOD_STEPS,
  PRINTER_MODELS,
  TESTIMONIALS,
} from '../data/salesContent';

test('formatSpanishDate returns DD/MM/YYYY format', () => {
  const sample = new Date(2026, 11, 17); // 17 Dec 2026
  assert.equal(formatSpanishDate(sample), '17/12/2026');
  const padded = new Date(2026, 0, 5); // 05 Jan 2026
  assert.equal(formatSpanishDate(padded), '05/01/2026');
});

test('isExternalCheckoutConfigured distinguishes placeholder vs live https URL', () => {
  assert.equal(isExternalCheckoutConfigured('#tu-enlace-de-checkout'), false);
  assert.equal(isExternalCheckoutConfigured(''), false);
  assert.equal(isExternalCheckoutConfigured('https://pay.example.com/plan-completo'), true);
});

test('printer index cycling and counter formatting work accurately', () => {
  assert.equal(getNextPrinterIndex(0, 5), 1);
  assert.equal(getNextPrinterIndex(4, 5), 0);
  assert.deepEqual(formatPrinterCounter(0, 5), { current: '01', total: '05' });
  assert.deepEqual(formatPrinterCounter(4, 5), { current: '05', total: '05' });
});

test('toggleFaqItem opens and closes items independently', () => {
  const initial = new Set<number>();
  const opened = toggleFaqItem(initial, 2);
  assert.equal(opened.has(2), true);
  const closed = toggleFaqItem(opened, 2);
  assert.equal(closed.has(2), false);
});

test('commercial rules: single plan, exact US$ 9,99 price, ArtePapel 3D brand, 15-day warranty, zero Portuguese leaks', () => {
  assert.equal(SALES_CONFIG.brandName, 'ArtePapel 3D');
  assert.equal(SALES_CONFIG.planName, 'PLAN COMPLETO');
  assert.equal(SALES_CONFIG.priceFormatted, 'US$ 9,99');
  assert.equal(isExternalCheckoutConfigured(SALES_CONFIG.checkoutUrl), false);

  // Verify section counts match reference faithfully
  assert.equal(PRINTER_MODELS.length, 5);
  assert.equal(BENEFITS.length, 4);
  assert.equal(METHOD_STEPS.length, 3);
  assert.equal(GALLERY_ITEMS.length, 8);
  assert.equal(BONUSES.length, 4);
  assert.equal(TESTIMONIALS.length, 3);
  assert.equal(COMPLETE_PLAN_FEATURES.length, 21);
  assert.equal(FAQ_ITEMS.length, 9);

  // Combine all text strings to guarantee zero Portuguese residue, zero Paper Prime, zero 7-day warranty
  const allCopy = JSON.stringify({
    SALES_CONFIG,
    PRINTER_MODELS,
    BENEFITS,
    METHOD_STEPS,
    GALLERY_ITEMS,
    BONUSES,
    TESTIMONIALS,
    COMPLETE_PLAN_FEATURES,
    FAQ_ITEMS,
  });

  assert.equal(/Garantía de 15 días/.test(allCopy), true);
  for (const t of TESTIMONIALS) {
    assert.equal(/Mamá|Papá/.test(t.city), true, `Testimonial ${t.name} must identify as Mamá or Papá`);
  }

  const forbiddenPatterns = [
    /Paper\s*Prime/i,
    /7\s*días/i,
    /R\$/i,
    /Acesso Básico/i,
    /Plan Esencial/i,
    /Bônus/i,
    /Grátis/i,
    /Pagamento/i,
    /Promoção/i,
    /impressora/i,
    /tilimcheckout/i,
    /São Paulo/i,
    /Curitiba/i,
    /Belo Horizonte/i,
  ];

  for (const pattern of forbiddenPatterns) {
    assert.equal(pattern.test(allCopy), false, `Forbidden pattern matched: ${pattern}`);
  }
});
