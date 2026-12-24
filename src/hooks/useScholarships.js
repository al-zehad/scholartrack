import { useSyncExternalStore } from 'react'
import {
  clearDemoRecords,
  createScholarship,
  deleteScholarship,
  getSnapshot,
  resetStorage,
  setScholarshipStatus,
  subscribe,
  updateScholarship,
} from '../services/scholarshipService.js'

/**
 * Loads scholarship records and exposes actions to the UI.
 *
 * Pages use this hook instead of talking to the service or storage directly.
 * The service holds the records and notifies subscribers whenever they change,
 * so every component calling this hook stays in sync — including the always-on
 * storage notice in the app shell (M09).
 *
 * Actions return the service result unchanged so callers can react to
 * validation errors, exactly as before.
 */
export function useScholarships() {
  const { records, storageStatus } = useSyncExternalStore(
    subscribe,
    getSnapshot,
  )

  return {
    records,
    storageStatus,
    clearSamples: clearDemoRecords,
    resetStorage,
    addScholarship: createScholarship,
    updateScholarship,
    updateStatus: setScholarshipStatus,
    deleteScholarship,
  }
}
