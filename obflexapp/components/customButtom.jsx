import { View, Text, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { Link } from 'expo-router';

const CustomButtom = ({title, handlePress, containerStyles, isLoading}) => {
    return (
        <TouchableOpacity 
            onPress={handlePress}
            activeOpacity={0.7}
            className={`mt-5 rounded-lg ${containerStyles} bg-yellow-500 p-3  ${isLoading ? 'opacity-50' : ''}`}
        >
            <Text className="text-blue-900 text-lg text-center font-semibold">
                {title}
            </Text>
        </TouchableOpacity>
    )
}

export default CustomButtom;