import { COLORS } from "@/constants/theme"
import { Ionicons } from "@expo/vector-icons"
import { Tabs } from 'expo-router'
import React from 'react'

export default function TabLayout() {
    return (
        <Tabs 
        screenOptions={{
            tabBarShowLabel: false,
            headerShown: false,
            tabBarActiveTintColor: COLORS.primary, 
            tabBarInactiveTintColor: COLORS.grey,
            
        tabBarStyle: {
            backgroundColor: "black",
            borderTopWidth:0 ,
            position: "absolute",
            elevation: 0,
            height: 40,
            paddingBottom: 8,},
            }}>
            <Tabs.Screen name = 'index' options={{tabBarIcon: ({size,color}) => <Ionicons name = "home" size={size} color={color}></Ionicons>}}/>
            <Tabs.Screen name = 'calendar' options={{tabBarIcon: ({size,color}) => <Ionicons name = "calendar" size={size} color={color}></Ionicons>}}/>
            <Tabs.Screen name = 'studyGroups' options={{tabBarIcon: ({size,color}) => <Ionicons name = "people-outline" size={size} color={COLORS.primary}></Ionicons>}}/>
            <Tabs.Screen name = 'progress' options={{tabBarIcon: ({size,color}) => <Ionicons name = "bar-chart-outline" size={size} color={color}></Ionicons>}}/>
            <Tabs.Screen name = 'tasks'options={{tabBarIcon: ({size,color}) => <Ionicons name = "list-outline" size={size} color={color}></Ionicons>}}/>
        </Tabs>
    )
}
