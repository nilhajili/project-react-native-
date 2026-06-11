import { Text, TouchableOpacity, View, SafeAreaView, Platform, StatusBar } from 'react-native'
import { Image } from 'expo-image'
import { Stack } from 'expo-router'
import Ionicons from '@expo/vector-icons/Ionicons';
import React from 'react'

const Index = () => {
  return (
    <View className='flex-1 bg-white rounded-b-3xl'>
      <StatusBar barStyle="light-content" backgroundColor="#02112b" />
      <View className='bg-[#02112b] h-[30%] rounded-b-[50px]'>
        <SafeAreaView className='flex-1'>
          <View className={`flex-1 px-10 ${Platform.OS === 'android' ? 'pt-4' : ''}`}>
            <View className='flex-row justify-between items-center'>
              <TouchableOpacity onPress={() => {}}>
                <Ionicons name="grid" size={24} color="white" />    
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {}}>
                <Ionicons name="ellipsis-vertical" size={24} color="white" />    
              </TouchableOpacity>
            </View>
            <View className='mt-10'>
              <Text className='text-amber-50 text-xl font-light'>
                Welcome Back!
              </Text>
            </View>
            <View className='flex-row items-center mt-2'>
                <Image
                source={{
                    uri: 'https://www.concur.com/sites/default/files/acn/2025-06/D7-hero-images-99.png',
                }}
                style={{
                    width: 120,
                    height: 180,
                    backgroundColor: '#fff',
                    borderRadius: 20,
                    marginRight: 60,
                
                    transform: [{ translateY: 30 }],
                }}
                />
            <View className='flex-col justify-center pl-4 pb-10'>
                <Text className='text-white text-lg font-extralight'>
                Hira R.
                </Text>
                <Text className='text-2xl font-bold text-amber-50'>
                $4,763.40
                </Text>
                <Text className='text-amber-50 text-xs'>
                Available Balance
                </Text>
            </View>
            </View>

          </View>
        </SafeAreaView>
      </View>
      <View className='flex-1 px-10 mt-30 flex-row justify-between'>
        <View className='flex-col'>
            <Text className='text-3xl font-bold text-[#02112b] mb-4'>
            Activities
            </Text>
            <View className='bg-[#f8f1f1fb] rounded-4xl p-7 w-[200px] h-[130px] text-center justify-center '> 
                <View className='flex-row items-center mb-2 gap-20'>
                    <Text className='text-[#02112b] font-extrabold'>Lean</Text>
                    <Text className='text-[#02112b] font-light ml-4 text-sm'>Details</Text>
                </View>
                <View className='flex-row items-center mb-2 gap-12'>
                    <Text className='text-[#02112b] font-light text-sm'>Pending</Text>
                    <Text className='text-[#02112b] font-extrabold text-base ml-4'>$2,839.2</Text>
                </View>
            </View>
            <View className='bg-[#02112b] rounded-4xl p-4 w-[200px] h-[120px] items-center justify-center mt-6'>
                <Ionicons name="cash-outline" size={40} color="white" />
                <Text className='text-white text-ml font-medium mt-2'>Topup</Text>
            </View>
        </View>
      <View className='flex-col ml-3'>
            <Text className='text-gray-500 text-base mt-2 ml-15'>Monthly Report</Text>
            <View className='bg-[#02112b] rounded-4xl h-[275px] mt-5 pb-50 items-center justify-center'>
                <Ionicons name="card-outline" size={40} color="white" />
            </View>
            <View className='bg-[#f8f1f1fb] rounded-4xl h-[200px] items-center justify-center' style={{marginTop: -200,zIndex: 10, paddingBottom: 30, }}>
                <Text className='text-[#02112b] text-3xl font-bold'>18</Text>
                <Text className='text-[#02112b] text-ml font-light'>Requests</Text>
                <Text className='text-[#02112b] text-xs font-light mt-8'>Requests channel</Text>
                <Text className='text-lg font-light rounded-full bg-[#02112b] text-white p-2 mt-2 pl-4 px-4'>+14</Text>
            </View>
            </View>
      </View>
    </View>
  )
}

export default Index