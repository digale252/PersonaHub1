import React from 'react'
import { Stack } from 'expo-router'
import { Ionicons } from "@expo/vector-icons"

const RootNavigation = () => {
  return (
    <Stack>
        
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        
    </Stack>
  )
}

export default RootNavigation

