/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import { Link } from 'expo-router'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { exactPath } from '../lib/utiles'

export interface Movie {
  adult: boolean
  backdrop_path: string | null
  genre_ids: number[]
  id: number
  original_language: string
  original_title: string
  overview: string
  popularity: number
  poster_path: string | null
  release_date: string
  title: string
  video: boolean
  vote_average: number
  vote_count: number
}

const MovieCard = ({
  id,
  title,
  poster_path,
  backdrop_path,
  vote_average,
  release_date,
}: Movie) => {
  return (
    <Link
      href={{
        pathname: '/movies/[id]',
        params: { id: id.toString() },
      }}
      asChild
    >
      <TouchableOpacity className='w-[30%] relative'>
        <Image
          source={{
            uri: exactPath(poster_path),
          }}
          className='w-full h-52 rounded-lg'
          resizeMode='cover'
        />

        <Text className='text-sm font-bold text-white mt-2' numberOfLines={1}>
          {title}
        </Text>

        <View className='flex-row items-center justify-start gap-x-1 absolute top-3 right-4'>
          <Image source={icons.star} className='size-4' />
          <Text className='text-white text-xs font-bold'>
            {Math.round(vote_average / 2)}
          </Text>
        </View>

        <View className='flex-row items-center justify-between'>
          <Text className='text-xs text-light-300 font-medium mt-1'>
            {release_date?.split('-')[0]}
          </Text>
        </View>
      </TouchableOpacity>
    </Link>
  )
}

export default MovieCard
