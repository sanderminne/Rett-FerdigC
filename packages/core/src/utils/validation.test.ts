import { describe, it, expect } from 'vitest';
import { isValidEmail, isValidId, isValidName } from './validation';

describe('validation', () => {
  describe('isValidEmail', () => {
    it('should return true for valid emails', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.co.uk')).toBe(true);
      expect(isValidEmail('test+tag@example.com')).toBe(true);
    });

    it('should return false for invalid emails', () => {
      expect(isValidEmail('invalid-email')).toBe(false);
      expect(isValidEmail('test@')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('')).toBe(false);
      expect(isValidEmail('test@.com')).toBe(false);
    });
  });

  describe('isValidId', () => {
    it('should return true for valid ids', () => {
      expect(isValidId('123')).toBe(true);
      expect(isValidId('abc')).toBe(true);
      expect(isValidId('user-123')).toBe(true);
    });

    it('should return false for invalid ids', () => {
      expect(isValidId('')).toBe(false);
      expect(isValidId(null as any)).toBe(false);
      expect(isValidId(undefined as any)).toBe(false);
    });
  });

  describe('isValidName', () => {
    it('should return true for valid names', () => {
      expect(isValidName('John')).toBe(true);
      expect(isValidName('John Doe')).toBe(true);
      expect(isValidName('  John  ')).toBe(true); // trimmed
    });

    it('should return false for invalid names', () => {
      expect(isValidName('')).toBe(false);
      expect(isValidName('   ')).toBe(false); // only whitespace
      expect(isValidName(null as any)).toBe(false);
      expect(isValidName(undefined as any)).toBe(false);
    });
  });
});
