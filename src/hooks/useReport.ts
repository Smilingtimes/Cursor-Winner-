import { useCallback, useEffect, useState } from 'react'
import type { BusinessReport } from '@/types/report'
import { loadReport } from '@/lib/storage'

export function useReport() {
  const [report, setReport] = useState<BusinessReport | null>(() => loadReport())

  const refresh = useCallback(() => setReport(loadReport()), [])

  useEffect(() => {
    const onStorage = () => refresh()
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [refresh])

  return { report, refresh, hasReport: !!report }
}
