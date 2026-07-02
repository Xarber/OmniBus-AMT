import { FontAwesome5, FontAwesome, Foundation, MaterialIcons } from "@expo/vector-icons";
import { Tabs } from 'expo-router';
import { NativeTabs } from 'expo-router/unstable-native-tabs';
import React from 'react';
import { Platform } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

function renderNativeTabs() {
  return (
    <SafeAreaView
      style={{ flex: 1 }}
      edges={["top"]}
    >
      <NativeTabs labelStyle={{ color: "rgba(255, 130, 1, 1.00)" }} tintColor="rgba(255, 130, 1, 1.00)">
        <NativeTabs.Trigger name="tpl">
          <NativeTabs.Trigger.Label>Il tuo TPL</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="chart.bar.fill" md="bar_chart"/>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="citypass">
          <NativeTabs.Trigger.Label>Citypass</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="person.fill" md="badge"/>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="index">
          <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="house.fill" md="home"/>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="report">
          <NativeTabs.Trigger.Label>Segnala</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="exclamationmark.triangle.fill" md="report"/>
        </NativeTabs.Trigger>
        <NativeTabs.Trigger name="travels">
          <NativeTabs.Trigger.Label>Viaggi</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf="square.and.pencil" md="app_registration" />
        </NativeTabs.Trigger>
      </NativeTabs>
    </SafeAreaView>
  );
}

function renderTabs() {
  return (
    <SafeAreaView
      style={{ flex: 1 }}
      edges={["top"]}
    >
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarHideOnKeyboard: true,
          tabBarStyle: {
            backgroundColor: "rgba(255, 130, 1, 1.00)"
          },
          tabBarActiveTintColor: "rgba(255, 130, 1, 1.00)",
          tabBarActiveBackgroundColor: "white",

          tabBarLabelStyle: { color: "white" },
          tabBarInactiveTintColor: "white",
        }}
      >
        <Tabs.Screen name="tpl" options={{ title: "Il tuo TPL", tabBarIcon: ({ color, size }) => (
          <Foundation name="graph-bar" size={size} color={color} />
        ), }} />
        <Tabs.Screen name="citypass" options={{ title: "Citypass", tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="id-card-alt" size={size} color={color} />
        ), }} />
        <Tabs.Screen name="index" options={{ title: "Home", tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="home" size={size} color={color} />
        ), }} />
        <Tabs.Screen name="report" options={{ title: "Segnala", tabBarIcon: ({ color, size }) => (
          <MaterialIcons name="report" size={size} color={color} />
        ), }} />
        <Tabs.Screen name="travels" options={{ title: "Viaggi", tabBarIcon: ({ color, size }) => (
          <MaterialIcons name="app-registration" size={size} color={color} />
        ), }} />
      </Tabs>
    </SafeAreaView>
  )
}

export default function TabLayout() {
  const isWeb = Platform.OS === "web";
  const renderMode = !isWeb ? "native" : "standard";

  if ((renderMode as any) === "native") {
    return renderNativeTabs();
  }
  return renderTabs();
}