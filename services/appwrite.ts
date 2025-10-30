import { Query } from 'react-native-appwrite'
import { createRow, getRow, updateRow } from '../lib/appwrite'
import { TMDB_CONFIG } from './api'

export const updateSearchCount = async (query: string, movie: Movie) => {
  try {
    const { rows, total } = await getRow('metrics', [
      Query.contains('searchTerm', query),
    ])

    if (total > 0) {
      const existingMovie = rows?.[0]

      await updateRow('metrics', existingMovie?.$id, {
        count: existingMovie?.count + 1,
      })
    } else {
      const url = movie?.poster_path
        ? `${TMDB_CONFIG.IMAGE_BASE_URL + movie?.poster_path}`
        : 'https://placeholder.co/600x400/1a1a1a/ffffff.png'

      await createRow('metrics', {
        searchTerm: query,
        count: 1,
        movie_id: movie?.id,
        poster_path: url,
        title: movie?.title,
      })
    }
  } catch (error) {
    console.log(error)
    throw error
  }
}

export const getTrendMovies = async (limit: number = 10) => {
  try {
    return await getRow('metrics', [
      Query.limit(limit),
      Query.orderDesc('count'),
    ])
  } catch (error) {
    console.log(error)
    throw error
  }
}
