import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View, Appearance } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import ThemeToggle from "../components/ThemeToggle";

const ThemeCtx = createContext();
export function useTheme() { return useContext(ThemeCtx); }

const THEME_KEY = "vitoria_portfolio_theme";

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
          headerStyle: { 
            backgroundColor: card,
            elevation: 0,
            shadowOpacity: 0,
            borderBottomWidth: 1,
            borderBottomColor: isDark ? "#334155" : "#e2e8f0"
          },
          headerTitleStyle: { 
            fontWeight: "700",
            fontSize: 18,
            color: text
          },
          headerTintColor: text,
          contentStyle: { backgroundColor: bg },
          headerRight: () => <ThemeToggle />
        }}
      >
        <Stack.Screen name="index" options={{ title: "Início" }} />
        <Stack.Screen name="sobre" options={{ title: "Sobre o App" }} />
        <Stack.Screen name="experiencia-academica" options={{ title: "Formação" }} />
        <Stack.Screen name="experiencia-profissional" options={{ title: "Experiência" }} />
        <Stack.Screen name="projetos" options={{ title: "Projetos" }} />
      </Stack>
    </View>
  );
}