import { View, Text, ScrollView, Image } from 'react-native'
import React, { useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import FormField from '../../components/FormField'
import images from '../../assets/images'
import CustomButtom from '../../components/customButtom'
import { Link, router } from 'expo-router'

const SignIn = () => {

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  return (
    <SafeAreaView className="bg-primary h-full px-4">
      <ScrollView>
        <View className="w-full min-h-[80vh] justify-center items-center px-4 my-6 ">

          <Image
            source={images.obb1}
            className="w-[130px] h-[130px]"
            resizeMode='contain'
          />
          <Text className="text-xl font-semibold text-white">
            Sign in to Obflex
          </Text>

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
            title="Sign In"
            handlePress={() => router.push('/home')}
            containerStyles="w-full"
            isLoading={false}
          />
        </View>

        <View className="flex-row justify-center items-center mt-6 gap-2">
            <Text className="text-center text-white">
              Don't have an account?
            </Text>
            <Link
              href="/sign-up"
              className="text-lg font-semibold text-yellow-500"
            >
              Sign Up
            </Link>
          </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default SignIn