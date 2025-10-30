/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useRouter } from 'expo-router'
import { useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import MovieCard from '../../components/card'
import SearchBar from '../../components/searchbar'
import TrendingMovieCard from '../../components/trending.card'
import { useFetch } from '../../hooks/use-fetch'
import { getPopularMovies, getTrendingMovies } from '../../services/api'

export default function Index() {
  const router = useRouter()
  const [page, setPage] = useState<number>(1)
  const [refreshing, setRefreshing] = useState(false)

  const { data, loading, error, fetchData } = useFetch(() =>
    getPopularMovies(page)
  )
  const {
    data: trendingMovies,
    loading: trendingLoading,
    error: trendingError,
  } = useFetch(() => getTrendingMovies())

  const onRefresh = () => {
    setRefreshing(true)
    setPage(1)
    fetchData().finally(() => setRefreshing(false))
  }

  const nextPage = () => {
    if (page < data?.total) setPage(prev => prev + 1)
  }

  const prevPage = () => {
    if (page > 1) setPage(prev => prev - 1)
  }

  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        className='absolute w-full h-full'
        resizeMode='cover'
      />

      <ScrollView
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        className='flex-1 px-5'
      >
        <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto' />

        {loading && trendingLoading ? (
          <ActivityIndicator
            size='large'
            className='mt-10 self-center'
            color='#0000ff'
          />
        ) : error || trendingError ? (
          <Text>{error?.message}</Text>
        ) : data?.data?.length > 0 ? (
          <View className='mt-10'>
            <SearchBar
              onPress={() => router.push('/search')}
              placeholder='Search Movie here'
            />

            {trendingMovies && (
              <View className='mt-10'>
                <Text className='text-white text-xl font-bold mt-5 mb-4'>
                  Trending Movies
                </Text>

                <FlatList
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  ItemSeparatorComponent={() => <View className='w-4' />}
                  className='mt-5 mb-4'
                  data={trendingMovies.data}
                  renderItem={({ item, index }) => (
                    <TrendingMovieCard movie={item} index={index} />
                  )}
                  keyExtractor={item => item?.movie_id?.toString()}
                />
              </View>
            )}

            <Text className='text-white text-xl font-bold mt-5 mb-4'>
              Popular Movies
            </Text>

            <FlatList
              data={data?.data}
              renderItem={({ item }) => <MovieCard {...item} />}
              keyExtractor={item => item.id?.toString()}
              numColumns={3}
              columnWrapperStyle={{
                justifyContent: 'flex-start',
                gap: 20,
                paddingRight: 5,
                marginBottom: 10,
              }}
              className='my-2'
              scrollEnabled={false}
            />

            <View className='flex-row justify-center my-8 gap-4'>
              <TouchableOpacity
                onPress={prevPage}
                disabled={page === 1}
                className={`px-5 py-2  rounded-lg ${
                  page === 1 ? 'bg-gray-50/0 ' : 'bg-accent'
                }`}
              >
                <Text className='text-white font-semibold'>Prev</Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={nextPage}
                disabled={page === data?.total}
                className={`px-5 py-2 rounded-lg ${
                  page === data?.total ? 'bg-gray-50/50' : 'bg-accent'
                }`}
              >
                <Text className='text-white font-semibold'>Next</Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <Text className='text-white text-center'>No movies found</Text>
        )}
      </ScrollView>
    </View>
  )
}
