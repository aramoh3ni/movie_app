import { getTrendMovies } from './appwrite'

// services/api.ts
export const TMDB_CONFIG = {
  BASE_URL: 'https://api.themoviedb.org/3',
  API_KEY: process.env.EXPO_PUBLIC_API_KEY || '',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/w500',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_API_KEY || ''}`,
  },
}

export const ENDPOINTS = {
  POPULAR_MOVIES: '/movie/popular',
  TOP_RATED_MOVIES: '/movie/top_rated',
  SEARCH: '/search/movie',
  DISCOVER: '/discover/movie',
  MOVIE_DETAIL: '/movie',
}

export const getPopularMovies = async (page: number = 1) => {
  const pathname = `${TMDB_CONFIG.BASE_URL}${ENDPOINTS.POPULAR_MOVIES}?language=en-US&page=${page}`

  const response = await fetch(pathname, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  })

  if (!response.ok) {
    throw new Error(
      `Failed to fetch popular movies: ${response.status} ${response.statusText}`
    )
  }

  const data = await response.json()
  return { data: data?.results || [], total: data?.total_pages }
}

export const getTopRatedMovies = async (page: number = 1) => {
  const pathname = `${TMDB_CONFIG.BASE_URL}${ENDPOINTS.TOP_RATED_MOVIES}?language=en-US&page=${page}`

  const response = await fetch(pathname, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch top rated movies: ${response.statusText}`)
  }

  const data = await response.json()
  return { data: data?.results || [], total: data?.total_pages }
}

export const getSearchMovies = async (query: string, page: number = 1) => {
  const pathname = `${TMDB_CONFIG.BASE_URL}${
    ENDPOINTS.SEARCH
  }?query=${encodeURIComponent(query)}&language=en-US&page=${page}`

  const response = await fetch(pathname, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch search movies: ${response.statusText}`)
  }

  const data = await response.json()
  return { data: data?.results || [], total: data?.total_pages }
}

export const getMovieDetails = async (movieId: string) => {
  try {
    const pathname = `${TMDB_CONFIG.BASE_URL}${ENDPOINTS.MOVIE_DETAIL}/${movieId}`

    const response = await fetch(pathname, {
      method: 'GET',
      headers: TMDB_CONFIG.headers,
    })

    if (!response.ok) throw new Error('Failed to fetch movie details')

    const data = await response.json()

    return data
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const getDiscoverMovies = async (page: number = 1) => {
  const pathname = `${TMDB_CONFIG.BASE_URL}${ENDPOINTS.DISCOVER}?language=en-US&page=${page}`

  const response = await fetch(pathname, {
    method: 'GET',
    headers: TMDB_CONFIG.headers,
  })

  if (!response.ok) {
    throw new Error(`Failed to fetch discover movies: ${response.statusText}`)
  }

  const data = await response.json()
  return { data: data?.results || [], total: data?.total_pages }
}

export const getTrendingMovies = async (page: number = 1) => {
  try {
    const { rows, total } = await getTrendMovies()

    return { data: rows, total }
  } catch (error) {
    console.log(error)
    return undefined
  }
}
