/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import { useLocalSearchParams, useRouter } from 'expo-router'
import React from 'react'
import {
  ActivityIndicator,
  Image,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { useFetch } from '../../hooks/use-fetch'
import { exactPath } from '../../lib/utiles'
import { getMovieDetails } from '../../services/api'

interface MovieInfoProps {
  label: string
  value?: string | number | null
}

const MovieInfo = ({ label, value }: MovieInfoProps) => (
  <View className='flex-col items-start justify-center mt-5'>
    <Text className='text-light-200 font-normal text-sm'>{label}</Text>
    <Text className='text-light-100 font-bold text-sm mt-2'>
      {value ?? 'N/A'}
    </Text>
  </View>
)

const MovieDetail = () => {
  const { id } = useLocalSearchParams()

  const router = useRouter()

  const { data, loading } = useFetch(() => getMovieDetails(id?.toString()))

  return (
    <View className='bg-primary flex-1'>
      {loading ? (
        <View className='flex-1 flex  justify-center items-center'>
          <ActivityIndicator size='large' />
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={{
            paddingBottom: 100,
          }}
        >
          <View className=''>
            <Image
              source={{ uri: exactPath(data?.poster_path) }}
              className='h-[600px] w-full'
              resizeMode='stretch'
            />
          </View>

          <View className='flex-col items-start justify-center mt-5 px-5'>
            <Text className='text-white font-bold text-xl'>{data?.title}</Text>

            <View className='flex-row justify-between gap-x-4 w-full'>
              <View className='flex-row items-center gap-x-1 mt-2'>
                <Text className='text-light-200 text-sm'>
                  {data?.release_date?.split('-')?.[0]}
                </Text>
                <Text className='text-light-200 text-sm'>{data?.runtime}m</Text>
              </View>

              <View className='flex-row items-center bg-dark-100 px-2 py-1 rounded-md gap-x-1 mt-2'>
                <Image source={icons.star} className='size-4' />
                <Text className='text-white font-bold text-sm'>
                  {Math.round(data?.vote_average ?? 0) / 10}
                </Text>

                <Text className='text-light-200 text-sm'>
                  ({data?.vote_count} votes)
                </Text>
              </View>
            </View>

            <MovieInfo label='Overview' value={data?.overview} />
            <MovieInfo
              label='Genres'
              value={data?.genres?.map((g: any) => g.name).join(' - ') ?? 'N/A'}
            />

            <View className='flex flex-row justify-between w-1/2'>
              <MovieInfo
                label='Budget'
                value={`$${data?.budget / 1000000} million`}
              />
              <MovieInfo
                label='Revenue'
                value={`$${data?.revenue / 1000000} million`}
              />
            </View>

            <MovieInfo
              label='Production Companies'
              value={
                data?.production_companies
                  ?.map((c: any) => c.name)
                  .join(', ') ?? 'N/A'
              }
            />
          </View>
        </ScrollView>
      )}

      <TouchableOpacity
        onPress={() => router.back()}
        className='absolute bottom-14 left-0 rounded-full right-0 mx-5 bg-accent  py-3.5 flex flex-row items-center justify-center z-50'
      >
        <Image
          source={icons.arrow}
          className='size-5 mr-1 mt-0.5 rotate-180'
          tintColor='#FFFFFF'
        />
        <Text className='text-white font-semibold text-base '>Go Back</Text>
      </TouchableOpacity>
    </View>
  )
}

export default MovieDetail
