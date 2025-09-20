import { useMemo } from 'react'
import { useAuth } from '@/app/providers/auth-provider'

const DEFAULT_FLAGS = {
  demoGames: true,
  enableSlots: true,
  enableRoulette: true
}

export const useFeatureFlags = () => {
  const { user } = useAuth()

  return useMemo(() => {
    if (user?.role === 'admin') {
      return { ...DEFAULT_FLAGS, adminToolkit: true }
    }
    return DEFAULT_FLAGS
  }, [user])
}
