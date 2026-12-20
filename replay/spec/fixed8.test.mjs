// Self-check for the "fixed8" decoder (run: node spec/fixed8.test.mjs). Mirrors dotabuff/manta's TestFixed8Encoder.
import assert from 'node:assert/strict';
import Reader from '../src/lib/parser/Reader.js';
import { fixed8Decoder, unsignedDecoder } from '../src/lib/parser/FieldDecoder.js';

// uint8[4] of 255 followed by a varint 0xFFFFFF: the array must take exactly 4 bytes
let r = new Reader(new Uint8Array([0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0xff, 0x07]));
const u8 = fixed8Decoder('uint8');
for (let i = 0; i < 4; i++) assert.equal(u8(r), 255);
assert.equal(unsignedDecoder(r), 0xffffff);

// int8 is signed, everything else unsigned
r = new Reader(new Uint8Array([0xff, 0x29, 0xff]));
assert.equal(fixed8Decoder('int8')(r), -1);
assert.equal(fixed8Decoder('int8')(r), 41);
assert.equal(fixed8Decoder('AnimationAlgorithm_t')(r), 255);
console.log('fixed8 ok');
