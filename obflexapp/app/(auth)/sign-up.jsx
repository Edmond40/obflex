import { View, Text, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import FormField from '../../components/FormField'
import images from '../../assets/images'
import { Link, router } from 'expo-router'
import CustomButtom from '../../components/customButtom'

const SignUp = () => {

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: ''
  })

  return (
    <SafeAreaView className="bg-primary h-full px-4">
      <ScrollView>
        <View className="w-full min-h-[85vh] justify-center items-center px-4 my-6">

          <Image
            source={images.obb1}
            className="w-[130px] h-[130px]"
            resizeMode='contain'
          />
          <Text className="text-xl font-semibold text-white">
            Sign up to Obflex
          </Text>
          <FormField
            title="Username"
            value={form.username}
            handleChangeText={(e) => setForm({
              ...form,
              username: e
            })}
            otherStyles="mt-6"
            
          />
          <FormField
            title="Email"
            value={form.email}
            handleChangeText={(e) => setForm({
              ...form,
              email: e
            })}
            otherStyles="mt-6"
            keyboardType="email-address"
          />

          <FormField
            title="Password"
            value={form.password}
            handleChangeText={(e) => setForm({
              ...form,
              password: e
            })}
            otherStyles="mt-6"
            keyboardType="password"
          />
          <CustomButtom
            title="Sign Up"
            handlePress={() => router.push('/home')}
            containerStyles="w-full"
            isLoading={false}
          />

          <View className="flex-row justify-center items-center mt-6 gap-2">
            <Text className="text-center text-white">
              Already have an account?
            </Text>
            <Link
              href="/sign-in"
              className="text-lg font-semibold text-yellow-500"
            >
              Sign In
            </Link>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

export default SignUp