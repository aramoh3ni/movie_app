/* eslint-disable import/no-unresolved */
import { images } from '@/constants/images'
import { Image, ImageBackground, Text } from 'react-native'

export const TabIcon = ({
  source,
  focused,
  title,
}: {
  source: any
  focused: boolean
  title: string
}) => (
  <ImageBackground
    className='flex flex-row w-full flex-1 min-w-[112px] min-h-14 mt-6 justify-center items-center rounded-full overflow-hidden'
    source={focused ? images.highlight : undefined}
  >
    <Image
      source={source}
      className='size-5'
      tintColor={focused ? '#151312' : '#a8b5db'}
    />
    {focused && (
      <Text className={`text-secondary text-base font-semibold ml-2`}>
        {title}
      </Text>
    )}
  </ImageBackground>
)
