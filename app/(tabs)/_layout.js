import { Tabs} from 'expo-router'
import { StyleSheet } from 'react-native'
import React from 'react'
import { Ionicons } from "@expo/vector-icons"


const TabsNavigation = () => {
  return (
    <Tabs>

      <Tabs.Screen  name="dashboard" options={{ tabBarIcon: ({ color }) => (<Ionicons name="home" size={20} color="#41E2B8" />)}} />
      <Tabs.Screen  name="main" options={{ tabBarIcon: ({ color }) => (<Ionicons name="list-outline" size={20} color="#41E2B8" />)}} />
      <Tabs.Screen  name="setting" options={{ tabBarIcon: ({ color }) => (<Ionicons name="construct-outline" size={20} color="#41E2B8" />)}}/>
 
    </Tabs>
  )
}

export default TabsNavigation

const styles = StyleSheet.create({})