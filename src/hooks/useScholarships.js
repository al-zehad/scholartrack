import { useCallback, useState } from 'react'
import {
  clearDemoRecords,
  listScholarships,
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

  return { records, refresh, clearSamples }
}
