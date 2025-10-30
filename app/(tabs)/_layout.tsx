/* eslint-disable import/no-unresolved */
import { icons } from '@/constants/icons'
import { Tabs } from 'expo-router'
import React from 'react'
import { TabIcon } from '../../components/tab.icon'

const TabsLayout = () => {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarItemStyle: {
          width: '100%',
          height: 60,
          justifyContent: 'center',
          alignItems: 'center',
        },
        tabBarStyle: {
          backgroundColor: '#0f0d23',
          borderRadius: 50,
          marginHorizontal: 20,
          marginBottom: 36,
          height: 60,
          position: 'absolute',
          bottom: 0,
          left: 0,
          paddingHorizontal: 15,
          borderWidth: 1,
          borderColor: '#0f0d23',
        },
      }}
    >
      <Tabs.Screen
        name='index'
        options={{
          title: '',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.home} focused={focused} title='Home' />
          ),
        }}
      />
      <Tabs.Screen
        name='search'
        options={{
          title: '',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.search} focused={focused} title='Search' />
          ),
        }}
      />
      <Tabs.Screen
        name='saved'
        options={{
          title: '',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.save} focused={focused} title='Saved' />
          ),
        }}
      />
      <Tabs.Screen
        name='profile'
        options={{
          title: '',
          headerShown: false,
          tabBarIcon: ({ focused }) => (
            <TabIcon source={icons.person} focused={focused} title='Profile' />
          ),
        }}
      />
    </Tabs>
  )
}

export default TabsLayout
