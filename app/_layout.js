import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, TouchableOpacity, Text, Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from '@expo/vector-icons';

const ThemeCtx = createContext();
export function useTheme() { return useContext(ThemeCtx); }

const THEME_KEY = "lucas_portfolio_theme";

function ThemeProvider({ children }) {
  const sys = Appearance?.getColorScheme?.() || "light";
  const [mode, setMode] = useState(sys);

  useEffect(() => {
    AsyncStorage.getItem(THEME_KEY).then(v => v && setMode(v));
  }, []);

  const value = useMemo(() => ({
    mode,
    isDark: mode === "dark",
    toggle: async () => {
      const nx = mode === "dark" ? "light" : "dark";
      setMode(nx);
      await AsyncStorage.setItem(THEME_KEY, nx);
    }
  }), [mode]);

  return <ThemeCtx.Provider value={value}>{children}</ThemeCtx.Provider>;
}

function HeaderRight() {
  const { isDark, toggle } = useTheme();
  return (
    <TouchableOpacity onPress={toggle} style={{ paddingHorizontal: 12 }}>
      <Ionicons name={isDark ? "sunny" : "moon"} size={24} color={isDark ? "#fbbf24" : "#6366f1"} />
    </TouchableOpacity>
  );
}

export default function Layout() {
  return (
    <ThemeProvider>
      <Shell />
    </ThemeProvider>
  );
}

function Shell() {
  const { isDark } = useTheme();
  const bg = isDark ? "#0f172a" : "#f8fafc";
  const card = isDark ? "#1e293b" : "#ffffff";
  const text = isDark ? "#f1f5f9" : "#0f172a";

  return (
    <View style={{ flex: 1, backgroundColor: bg }}>
      <StatusBar style={isDark ? "light" : "dark"} />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: card },
          headerTitleStyle: { fontWeight: '700', color: text },
          headerTintColor: text,
          contentStyle: { backgroundColor: bg },
          headerRight: () => <HeaderRight />,
        }}
      >
        <Stack.Screen name="index" options={{ title: "Início" }} />
        <Stack.Screen name="sobre" options={{ title: "Sobre o App" }} />
        <Stack.Screen name="experiencia-academica" options={{ title: "Formação Acadêmica" }} />
        <Stack.Screen name="experiencia-profissional" options={{ title: "Experiência Profissional" }} />
        <Stack.Screen name="projetos" options={{ title: "Projetos" }} />
      </Stack>
    </View>
  );
}