/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import React from 'react'
import { Image, TextInput, View } from 'react-native'

type Props = {
  placeholder?: string
  onPress?: () => void
  onTextChange?: (t: string) => void
  value?: string
  autoFocus?: boolean
}

const SearchBar = ({
  placeholder,
  onPress,
  onTextChange,
  value,
  autoFocus,
}: Props) => {
  return (
    <View className='flex-row items-center bg-dark-200 rounded-full px-5 py-4 '>
      <Image source={icons.search} className='size-5' tintColor='#a8b5db' />
      <TextInput
        placeholder={placeholder}
        onPress={onPress}
        onPressIn={onPress}
        onChangeText={onTextChange}
        value={value}
        placeholderTextColor='#a8b5db'
        className='flex-1 ml-2 text-white'
        autoFocus={autoFocus}
      />
    </View>
  )
}

export default SearchBar
