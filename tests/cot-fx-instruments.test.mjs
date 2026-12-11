import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { FINANCIAL_INSTRUMENTS } from '../scripts/seed-cot.mjs';

// Verbatim market_and_exchange_names from the CFTC TFF report (yw9f-hn96),
// report date 2026-12-01.
const CFTC_FX_MARKETS = {
  EC: 'EURO FX - CHICAGO MERCANTILE EXCHANGE',
  JY: 'JAPANESE YEN - CHICAGO MERCANTILE EXCHANGE',
  BP: 'BRITISH POUND - CHICAGO MERCANTILE EXCHANGE',
  AD: 'AUSTRALIAN DOLLAR - CHICAGO MERCANTILE EXCHANGE',
  NE: 'NZ DOLLAR - CHICAGO MERCANTILE EXCHANGE',
  CD: 'CANADIAN DOLLAR - CHICAGO MERCANTILE EXCHANGE',
  SF: 'SWISS FRANC - CHICAGO MERCANTILE EXCHANGE',
  MP: 'MEXICAN PESO - CHICAGO MERCANTILE EXCHANGE',
  DX: 'USD INDEX - ICE FUTURES U.S.',
};

// Neighbouring markets in the same report that must not be picked up.
const DECOYS = [
  'EURO FX/BRITISH POUND XRATE - CHICAGO MERCANTILE EXCHANGE',
  'EURO FX/JAPANESE YEN XRATE - CHICAGO MERCANTILE EXCHANGE',
  'NIKKEI STOCK AVERAGE YEN DENOM - CHICAGO MERCANTILE EXCHANGE',
  'BRAZILIAN REAL - CHICAGO MERCANTILE EXCHANGE',
  'SO AFRICAN RAND - CHICAGO MERCANTILE EXCHANGE',
  'EURO SHORT TERM RATE - CHICAGO MERCANTILE EXCHANGE',
];

const matchesFor = name => FINANCIAL_INSTRUMENTS.filter(t => t.pattern.test(name)).map(t => t.code);

describe('seed-cot: FX instrument coverage', () => {
  for (const [code, market] of Object.entries(CFTC_FX_MARKETS)) {
    it(`${market} maps to ${code} and nothing else`, () => {
      assert.deepEqual(matchesFor(market), [code]);
    });
  }

  for (const market of DECOYS) {
    it(`ignores ${market}`, () => {
      assert.deepEqual(matchesFor(market), []);
    });
  }

  it('keeps instrument codes unique', () => {
    const codes = FINANCIAL_INSTRUMENTS.map(t => t.code);
    assert.equal(new Set(codes).size, codes.length);
  });
});
