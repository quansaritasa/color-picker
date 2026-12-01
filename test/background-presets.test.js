import test from 'node:test';
import assert from 'node:assert/strict';

import { parseHex } from '../src/color.js';
import { contrastRatio } from '../src/contrast.js';
import { PRESET_SETS, allColors } from '../src/presets.js';

test('background preset tables', () => {
  /* The background set ships three 120-color categories: Vivid (badge inks +
     deep tier + fill-ins), Pale (washes + 6 neutral greys), and Dark (deep
     surfaces readable with white text). */
  const background = PRESET_SETS.background;
  assert.equal(background.Vivid.length, 120);
  assert.equal(background.Vivid[0], '#70B1ED', 'the default background color leads');
  for (const hex of [
    '#FA0C86', '#FE2832', '#D76807', '#B88007', '#9B8F08', '#6C9E08', '#0BA75D',
    '#0BA28F', '#0A9DB2', '#0A96D6', '#3189FD', '#8075FD', '#B94BFD', '#E70CD0',
  ]) assert.ok(background.Vivid.includes(hex), `deep tier ${hex}`);
  /* The app's low-chroma tail ships inside Vivid, not as its own category. */
  for (const hex of ['#6DB2BA', '#9DB0DF', '#C993A6', '#DA9FA4']) assert.ok(background.Vivid.includes(hex), `dusty ${hex}`);
  assert.ok(!('Dusty' in background));
  /* The pale washes, merged into one category and de-duplicated, so the contrast
     suggestions still have partners for a mid-tone text color. */
  assert.equal(background.Pale.length, 120);
  for (const hex of ['#FBF6AE', '#E6F0D3', '#D5F9BA', '#A8FAFF', '#CDF5FF']) assert.ok(background.Pale.includes(hex), hex);
  assert.deepEqual(background.Pale.slice(-6), ['#FAFAFA', '#F9FAFB', '#F5F5F5', '#F3F4F6', '#E5E7EB', '#D1D5DB'], 'greys last');
  assert.equal(new Set(background.Pale).size, 120, 'no color twice in Pale');
  /* Dark surfaces all clear 4.5:1 against white so light text has readable partners. */
  assert.equal(background.Dark.length, 120);
  const white = parseHex('#FFFFFF');
  for (const hex of background.Dark) {
    assert.ok(contrastRatio(parseHex(hex), white) >= 4.5, `Dark ${hex}`);
  }
});

test('the background palette is 360 distinct colors across its three categories', () => {
  const { Vivid, Pale, Dark } = PRESET_SETS.background;
  assert.equal(new Set(Vivid).size, 120, 'Vivid repeats no color');
  assert.equal(new Set(Dark).size, 120, 'Dark repeats no color');
  assert.deepEqual(allColors(PRESET_SETS.background).slice(0, 120), Vivid, 'All starts with Vivid');
  assert.equal(allColors(PRESET_SETS.background).length, 360, 'All is Vivid + Pale + Dark');
  assert.equal(new Set([...Vivid, ...Pale, ...Dark]).size, 360, 'the categories share no color');
});
