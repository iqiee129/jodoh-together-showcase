import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateBookingPrice, getBookingQuantities, hasUnitEvidence } from '../examples/vendorPricing.ts';
const base = { minPrice: 25, maxPrice: 30, priceUnit: 'per_person', tableCapacity: null, minimumGuests: null, minimumTables: null };
test('per-guest estimate respects guest count', () => assert.deepEqual(calculateBookingPrice(base, 200), { min: 5000, max: 6000 }));
test('round up to whole tables', () => assert.deepEqual(getBookingQuantities({ ...base, tableCapacity: 10 }, 201), { billableGuests: 201, tables: 21 }));
test('missing table capacity returns unknown instead of a guess', () => assert.deepEqual(calculateBookingPrice({ ...base, priceUnit: 'per_table' }, 200), { min: null, max: null }));
test('minimum guest count affects total', () => assert.deepEqual(calculateBookingPrice({ ...base, minimumGuests: 100 }, 75), { min: 2500, max: 3000 }));
test('source quote must actually mention price unit', () => {
  assert.equal(hasUnitEvidence('per_person', 'RM25 per guest', 'Catering offers RM25 per guest.'), true);
  assert.equal(hasUnitEvidence('per_person', 'RM25 per guest', 'Fixed package price RM5000.'), false);
});
