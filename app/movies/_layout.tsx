import { Stack } from 'expo-router'

export default function RootLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name='movies/[id]'
        options={{
          headerShown: true,
        }}
      />
    </Stack>
  )
}
