import { expect, test } from 'vitest'
import { isAtLeast } from './version'

test('versions compare by number, and one that cannot be read counts as older', () => {
  expect(isAtLeast('7.0.1', '7.0.1')).toBe(true)
  expect(isAtLeast('7.0.10', '7.0.9')).toBe(true)
  expect(isAtLeast('8.0.0', '7.0.1')).toBe(true)
  expect(isAtLeast('7.0.0', '7.0.1')).toBe(false)
  expect(isAtLeast('6.9.9', '7.0.1')).toBe(false)
  expect(isAtLeast('dev', '7.0.1')).toBe(false)
  expect(isAtLeast(undefined, '7.0.1')).toBe(false)
})
