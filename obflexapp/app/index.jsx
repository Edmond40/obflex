import { StatusBar } from 'expo-status-bar';
import { View, Text, ScrollView, Image } from 'react-native';
import "../global.css";
import { SafeAreaView } from 'react-native-safe-area-context';
import images from '../assets/images'
import CustomButtom from '../components/customButtom';
import { router } from 'expo-router';
import Typewriter from '../components/Typewriter';

export default function Index() {
    return (
        <SafeAreaView className="flex justify-center bg-primary h-full">
            <ScrollView contentContainerStyle={{ height: '100%' }}>
                <View className="w-full h-full justify-center items-center px-4 gap-4">
                    <Image
                        source={images.obb1}
                        className="w-[130px] h-[84px]"
                        resizeMode="contain"
                    />

                    <View className="w-full h-[235px] overflow-hidden relative">
                        <Image
                            source={images.movie}
                            className="w-[136px] h-[215px] absolute top-2 left-10 -rotate-6 bottom-0 rounded-3xl border-2 border-white"
                            resizeMode="cover"
                        />
                        <Image
                            source={images.movie2}
                            className="w-[136px] h-[215px] absolute top-2 right-10 rotate-6 bottom-0 rounded-3xl border-2 border-white"
                            resizeMode="cover"
                        />
                    </View>
                    <Typewriter
                        texts={["Hit Play, Vibe On😎", "No Dull Moment 🎥", "Your Chill Spot 🎬"]}
                        delay={80}
                        fadeDelay={2500}
                        className='text-xl text-white font-cursive font-semibold text-center'
                    />

                    <CustomButtom
                        title="Continue with Email"
                        handlePress={() => router.push('/sign-in')}
                        containerStyles="px-4"
                    />
                </View>
            </ScrollView>
            <StatusBar backgroundColor='#161622' style='light' />
        </SafeAreaView>
    );
}
