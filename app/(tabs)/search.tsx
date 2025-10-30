/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import { images } from '@/constants/images'
import { useEffect, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Image,
  ScrollView,
  Text,
  View,
} from 'react-native'
import MovieCard from '../../components/card'
import SearchBar from '../../components/searchbar'
import { useDebounce } from '../../hooks/use-debounce'
import { useFetch } from '../../hooks/use-fetch'
import { getSearchMovies } from '../../services/api'
import { updateSearchCount } from '../../services/appwrite'

export default function Search() {
  const [search, setSearch] = useState<string>('')

  const debouncedSearch = useDebounce(search, 500)

  const { data, loading, error } = useFetch(() =>
    getSearchMovies(debouncedSearch)
  )

  useEffect(() => {
    if (search && data?.data?.length > 0 && data?.data?.[0]?.id) {
      updateSearchCount(search, data?.data?.[0])
    }
  }, [data?.data, search])

  return (
    <View className='flex-1 bg-primary'>
      <Image
        source={images.bg}
        className='absolute w-full h-full'
        resizeMode='cover'
      />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        className='flex-1 px-5'
      >
        <Image source={icons.logo} className='w-12 h-10 mt-20 mb-5 mx-auto' />

        <View className='mt-10'>
          <SearchBar
            onTextChange={text => setSearch(text)}
            value={search}
            autoFocus={true}
            placeholder='Search Movie here'
          />
          {loading ? (
            <ActivityIndicator
              size='large'
              className='mt-10 self-center'
              color='#0000ff'
            />
          ) : (
            <View className='mt-10'>
              {search && (
                <Text className='text-white text-xl font-bold mt-5 mb-4'>
                  Popular Movies
                </Text>
              )}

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
                className='mt-2 pb-32'
                scrollEnabled={false}
                ListEmptyComponent={
                  !loading && !error ? (
                    <View>
                      <Text className='text-white text-center mt-10'>
                        {search?.trim()
                          ? "No movies found for '" + search + "'"
                          : 'No movies found, Search for movies!'}
                      </Text>
                    </View>
                  ) : null
                }
              />
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  )
}
