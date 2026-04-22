import { describe, it, expect, vi, beforeEach } from 'vitest'
import { storage, STORAGE_KEYS } from '../utils/storage'

describe('storage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Clear localStorage before each test
    localStorage.clear()
  })

  it('stores and retrieves items', () => {
    const testData = { value: 42 }
    storage.setItem(STORAGE_KEYS.COUNTER_STATE, testData)
    const retrieved = storage.getItem(STORAGE_KEYS.COUNTER_STATE)
    expect(retrieved).toEqual(testData)
  })

  it('returns null for non-existent keys', () => {
    const result = storage.getItem('non-existent-key')
    expect(result).toBeNull()
  })

  it('removes items', () => {
    storage.setItem('test-key', 'test-value')
    storage.removeItem('test-key')
    const result = storage.getItem('test-key')
    expect(result).toBeNull()
  })
})
