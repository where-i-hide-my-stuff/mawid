import { describe, expect, it } from 'vitest';
import { emptyDraft, validate, digitsOf } from './booking';
import { ratio } from '../ui/contrast';
const msg = { specialtyId: 'S', day: 'D', period: 'P', name: 'N', phone: 'PH', note: 'NO' };
describe('booking validation', () => {
  it('step 1 needs a specialty', () => { expect(validate(1, emptyDraft, msg).specialtyId).toBe('S'); expect(validate(1, { ...emptyDraft, specialtyId: 'general' }, msg)).toEqual({}); });
  it('step 2 needs day and period', () => { expect(Object.keys(validate(2, emptyDraft, msg))).toEqual(['day', 'period']); });
  it('step 3 checks name, phone digits and note length', () => {
    const ok = { ...emptyDraft, name: 'Ann', phone: '+000 12 345 678' };
    expect(validate(3, ok, msg)).toEqual({});
    expect(validate(3, { ...ok, name: 'A' }, msg).name).toBe('N');
    expect(validate(3, { ...ok, name: 'x'.repeat(81) }, msg).name).toBe('N');
    expect(validate(3, { ...ok, phone: '12 34' }, msg).phone).toBe('PH');
    expect(validate(3, { ...ok, note: 'x'.repeat(201) }, msg).note).toBe('NO');
  });
  it('digitsOf strips formatting', () => { expect(digitsOf('+1 (234) 56-7')).toBe('1234567'); });
});
describe('contrast helper', () => {
  it('black on white is 21:1 and handles short hex', () => { expect(ratio('#000000', '#ffffff')).toBeCloseTo(21, 0); expect(ratio('#000', '#fff')).toBeCloseTo(21, 0); });
});
import { waLink } from '../config/contact';
describe('waLink', () => {
  it('keeps digits only and encodes the prefilled text', () => {
    expect(waLink('+961 70 123 456')).toBe('https://wa.me/96170123456');
    expect(waLink('96170123456', 'Hi there\nName: A')).toBe('https://wa.me/96170123456?text=Hi%20there%0AName%3A%20A');
  });
});
