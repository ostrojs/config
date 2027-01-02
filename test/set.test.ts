import { describe, test, expect } from '@jest/globals';
import set from '../src/set';
import Config from '../src/repository';

describe('set()', () => {

    test('creates nested objects and arrays', () => {
        expect(set({}, 'a.b.c', 1)).toEqual({ a: { b: { c: 1 } } });
        expect(set({}, 'a[0].b', 1)).toEqual({ a: [{ b: 1 }] });
        expect(set({}, 'a["x.y"]', 1)).toEqual({ a: { 'x.y': 1 } });
    });

    test('overwrites primitives and keeps existing objects', () => {
        expect(set({ a: 'text' }, 'a.b', 1)).toEqual({ a: { b: 1 } });
        expect(set({ a: null }, 'a.b', 1)).toEqual({ a: { b: 1 } });
        expect(set({ a: { c: 2 } }, 'a.b', 1)).toEqual({ a: { c: 2, b: 1 } });
    });

    test('prefers an existing literal key and ignores an empty path', () => {
        expect(set({ 'a.b': 0 }, 'a.b', 1)).toEqual({ 'a.b': 1 });
        expect(set({}, '', 1)).toEqual({});
    });

    test.each([
        '__proto__.polluted',
        'a.__proto__.polluted',
        '["__proto__"].polluted',
        'constructor.prototype.polluted',
        'prototype.polluted',
    ])('ignores prototype pollution path %s', (path) => {
        const config = new Config({ a: {} });
        config.set(path, 'yes');
        expect(({} as Record<string, unknown>).polluted).toBeUndefined();
        expect(Object.prototype).not.toHaveProperty('polluted');
    });
});
