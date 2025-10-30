/* eslint-disable import/no-unresolved */
import { Link } from 'expo-router'
import React from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'

import { images } from '@/constants/images'
import MaskedView from '@react-native-masked-view/masked-view'

type Props = {
  movie: any
  index: number
}

const TrendingMovieCard = ({ movie, index }: Props) => {
  return (
    <Link
      href={{
        pathname: '/movies/[id]',
        params: { id: movie?.movie_id?.toString()! },
      }}
      asChild
    >
      <TouchableOpacity className='w-40 relative'>
        <Image
          source={{
            uri: movie?.poster_path,
          }}
          className='w-40 h-48 rounded-lg'
          resizeMode='cover'
        />

        <View className='absolute bottom-9 -left-3.5 px-2 py-1 rounded-full'>
          <MaskedView
            maskElement={
              <Text className='font-bold text-white text-6xl  '>
                {index + 1}
              </Text>
            }
          >
            <Image
              source={images.rankingGradient}
              className='size-14'
              resizeMode='cover'
            />
          </MaskedView>
        </View>

        <Text className='text-sm font-bold text-white mt-2' numberOfLines={2}>
          {movie?.title}
        </Text>
      </TouchableOpacity>
    </Link>
  )
}

export default TrendingMovieCard
