import { Tabs } from "expo-router";
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'red' }}>
      
      <Tabs.Screen
        name="card"
        options={{
          title: "Card",
          headerShown: false,
          tabBarIcon: ({ size, color, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? 'home' : 'home-outline'}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="cash"
        options={{
          title: "Cash",
            headerShown: false,
          tabBarIcon: ({ size, color, focused }) => (
            <Ionicons
              color={color}
              size={size}
              name={focused ? 'information' : 'information-circle-outline'}
            />
          ),
        }}
      />

      <Tabs.Screen
        name="index"
        options={{
          title: "Plus",
          headerShown: false,
          tabBarIcon: ({ size, color }) => (
            <Ionicons color={color} size={size} name="person-outline" />
          ),
        }}
      />

      <Tabs.Screen
        name="user"
        options={{
          title: "User",
          headerShown: false,
          tabBarIcon: ({ size, color }) => (
            <Ionicons color={color} size={size} name="person-outline" />
          ),
        }}
      />

    </Tabs>
  )
}
