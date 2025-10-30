import { useCallback, useEffect, useState } from 'react'

export const useFetch = <T>(
  fetchFunction: () => Promise<T>,
  autoFetch = true
) => {
  const [data, setData] = useState<T | null>(null)
  const [loading, setLoading] = useState<boolean>(autoFetch)
  const [error, setError] = useState<Error | null>(null)

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await fetchFunction()
      setData(result)
    } catch (err: any) {
      // @ts-ignore
      setError(
        err instanceof Error ? err : new Error('An unknown error occurred')
      )
    } finally {
      setLoading(false)
    }
  }, [fetchFunction])

  if (autoFetch && data === null && !loading && !error) {
    fetchData()
  }

  const reset = () => {
    setData(null)
    setError(null)
    setLoading(autoFetch)
  }

  useEffect(() => {
    if (autoFetch) {
      fetchData()
    }
  }, [autoFetch, fetchData])

  return { data, loading, error, fetchData, reset }
}
