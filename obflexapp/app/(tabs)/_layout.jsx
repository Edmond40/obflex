import { Tabs } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'
import { Ionicons } from '@expo/vector-icons'

const TabIcon = ({ icon, color, name, focused }) => {
    return (
        <View className="items-center justify-center gap-1">
            <Ionicons name={icon} size={24} color={color} />
            <Text
                className={`${focused ? 'font-psemibold' : 'font-pregular'} text-xs`}
                style={{ color: color }}
                numberOfLines={1}
            >
                {name}
            </Text>
        </View>
    )
}

const TabsLayout = () => {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false,
                tabBarActiveTintColor: '#FF9C01',
                tabBarInactiveTintColor: '#CDCDE0',
                tabBarStyle: {
                    backgroundColor: '#03031dff',
                    borderTopWidth: 1,
                    borderTopColor: '#232533',
                    height: 84,
                    paddingTop: 7,
                }
            }}>
            <Tabs.Screen
                name="home"
                options={{
                    title: 'Home',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={focused ? "home" : "home-outline"}
                            color={color}
                            name="Home"
                            focused={focused}
                        />
                    )
                }} />
            <Tabs.Screen
                name="bookmark"
                options={{
                    title: 'Bookmark',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={focused ? "bookmark" : "bookmark-outline"}
                            color={color}
                            name="Bookmark"
                            focused={focused}
                        />
                    )
                }} />
            <Tabs.Screen
                name="downloads"
                options={{
                    title: 'Downloads',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={focused ? "download" : "download-outline"}
                            color={color}
                            name="Downloads"
                            focused={focused}
                        />
                    )
                }} />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color, focused }) => (
                        <TabIcon
                            icon={focused ? "person" : "person-outline"}
                            color={color}
                            name="Profile"
                            focused={focused}
                        />
                    )
                }} />
        </Tabs>
    )
}

export default TabsLayout
