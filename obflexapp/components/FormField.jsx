import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React, { useState } from 'react'
import { Ionicons } from '@expo/vector-icons'

const FormField = ({title, value, placeholder, handleChangeText, otherStyles, ...props}) => {

    const [showPassword, setShowPassword] = useState(false)

  return (
    <View className={`w-full space-y-2 ${otherStyles}`}>
      <Text className="text-white">{title}</Text>

      <View className="border-2 border-transparent flex-row items-center w-full h-16 px-4 bg-black-100 rounded-xl focus:border-yellow-400">
        <TextInput 
            className="flex-1 text-white font-semibold text-base"
            value={value}
            placeholder={placeholder}
            placeholderTextColor="#7b7b8b"
            onChangeText={handleChangeText}
            secureTextEntry={title === 'Password' && !showPassword}
        />
        {title === 'Password' && (
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)} className="ml-4">
                <Ionicons 
                    name={showPassword ? "eye" : "eye-off"}
                    size={24}
                    color="white"
                />
            </TouchableOpacity>
        )}
      </View>
    </View>
  )
}

export default FormField