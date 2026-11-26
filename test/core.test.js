import { test } from 'node:test';
import assert from 'node:assert/strict';
import { negotiate } from '../src/core.js';

test('returns the server-preferred protocol when both sides overlap', () => {
  const client = ['h2', 'http/1.1'];
  const server = ['http/1.1', 'h2'];
  assert.equal(negotiate(client, server), 'http/1.1');
});

test('returns the only common protocol', () => {
  assert.equal(negotiate(['h2'], ['h2', 'http/1.1']), 'h2');
});

test('returns null when there is no overlap', () => {
  assert.equal(negotiate(['h2'], ['http/1.1']), null);
});

test('server preference order wins over client order', () => {
  const client = ['http/1.1', 'h2', 'spdy/3'];
  const server = ['spdy/3', 'h2', 'http/1.1'];
  assert.equal(negotiate(client, server), 'spdy/3');
});

test('empty client list yields null', () => {
  assert.equal(negotiate([], ['h2']), null);
});

test('empty server list yields null', () => {
  assert.equal(negotiate(['h2'], []), null);
});

test('both empty yields null', () => {
  assert.equal(negotiate([], []), null);
});

test('duplicate protocols in client list do not affect result', () => {
  assert.equal(negotiate(['h2', 'h2', 'http/1.1'], ['http/1.1', 'h2']), 'http/1.1');
});

test('duplicate protocols in server list do not affect result', () => {
  assert.equal(negotiate(['h2'], ['h2', 'h2']), 'h2');
});

test('non-array clientProtocols throws TypeError', () => {
  assert.throws(() => negotiate('h2', ['h2']), TypeError);
});

test('non-array serverPreference throws TypeError', () => {
  assert.throws(() => negotiate(['h2'], 'h2'), TypeError);
});

test('protocol names are compared exactly (case-sensitive)', () => {
  assert.equal(negotiate(['H2'], ['h2']), null);
});
