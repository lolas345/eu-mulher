import { Ionicons } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";
import { Tabs } from "expo-router";
import { useEffect } from "react";

export default function TabsLayout() {
  useEffect(() => {
    NavigationBar.setVisibilityAsync("hidden");
  }, []);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#844D26",
        tabBarInactiveTintColor: "#AA8B65",
        tabBarStyle: {
          backgroundColor: "#FFF5DF",
          borderTopColor: "#E0C99D",
          height: 65,
          paddingBottom: 8,
          paddingTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="menu"
        options={{
          title: "Início",
          tabBarIcon: () => (
            <Ionicons name="home-outline" size={24} color="#844D26" />
          ),
        }}
      />

      <Tabs.Screen
        name="chat"
        options={{
          title: "Chatbot",
          tabBarIcon: () => (
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color="#844D26"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="ajuda"
        options={{
          title: "Ajuda",
          tabBarIcon: () => (
            <Ionicons name="fitness-outline" size={24} color="#844D26" />
          ),
        }}
      />
    </Tabs>
  );
}
