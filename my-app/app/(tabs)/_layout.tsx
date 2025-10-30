import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import FavoriteRecipesProvider from '../favorite-recipes-context';
import { Ionicons } from '@expo/vector-icons';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <FavoriteRecipesProvider>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
          headerShown: false,
          tabBarButton: HapticTab,
        }}>
        <Tabs.Screen
          name="index"
          options={{
            title: 'Search recipes',
            tabBarIcon: ({ color }) => <Ionicons size={28} name={"search-outline"} color={color} />,
          }}
        />
        <Tabs.Screen
          name="favorite-screen"
          options={{
            title: 'Favorite recipes',
            tabBarIcon: ({ color }) => <Ionicons size={28} name={"heart-outline"} color={color} />,
          }}
        />
      </Tabs>
    </FavoriteRecipesProvider>

  );
}
