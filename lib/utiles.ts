import { TMDB_CONFIG } from '../services/api'

export const exactPath = (url?: string | null) => {
  const path = url
    ? `${TMDB_CONFIG.IMAGE_BASE_URL + url}`
    : 'https://placeholder.co/600x400/1a1a1a/ffffff.png'

  return path
}
