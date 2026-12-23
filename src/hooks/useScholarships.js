import { useCallback, useState } from 'react'
import {
  clearDemoRecords,
  createScholarship,
  deleteScholarship,
  listScholarships,
  setScholarshipStatus,
  updateScholarship,
} from '../services/scholarshipService.js'

/**
 * Loads scholarship records and exposes actions to the UI.
 *
 * Pages use this hook instead of talking to the service or storage directly.
 * That keeps the components focused on presentation and gives a single place
 * to change how data is loaded later.
 */
export function useScholarships() {
  const [records, setRecords] = useState(() => listScholarships())

  const refresh = useCallback(() => {
    setRecords(listScholarships())
  }, [])

  const clearSamples = useCallback(() => {
    clearDemoRecords()
    refresh()
  }, [refresh])

  /** Validate and save a new record. Returns the service result unchanged. */
  const addScholarship = useCallback(
    (input) => {
      const result = createScholarship(input)
      if (result.ok) refresh()
      return result
    },
    [refresh],
  )

  /** Update an existing record. Returns the service result unchanged. */
  const editScholarship = useCallback(
    (id, input) => {
      const result = updateScholarship(id, input)
      if (result.ok) refresh()
      return result
    },
    [refresh],
  )

  /** Change only a record's status (FR-07). Returns the service result. */
  const changeStatus = useCallback(
    (id, status) => {
      const result = setScholarshipStatus(id, status)
      if (result.ok) refresh()
      return result
    },
    [refresh],
  )

  /** Delete a record. Returns the service result unchanged. */
  const removeScholarship = useCallback(
    (id) => {
      const result = deleteScholarship(id)
      if (result.ok) refresh()
      return result
    },
    [refresh],
  )

  return {
    records,
    refresh,
    clearSamples,
    addScholarship,
    updateScholarship: editScholarship,
    updateStatus: changeStatus,
    deleteScholarship: removeScholarship,
  }
}
