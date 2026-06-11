import { useColorScheme } from "@/hooks/use-color-scheme";
import { useRouter } from "expo-router";
import React, { useEffect, useRef } from "react";
import {
  ActivityIndicator,
  Animated,
  Image,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplashScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animasi fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 100,
      useNativeDriver: true,
    }).start();

    // Auto redirect setelah 3 detik
    const timer = setTimeout(() => {
      router.replace("/");
    }, 4000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView
      style={[
        styles.container,
        { backgroundColor: colorScheme === "dark" ? "#000" : "#fff" },
      ]}
    >
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        {/* Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/427ddce65ac99bbd5b9bfa58e9a4aa8169d39db7.png")}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        {/* Loading dengan animasi pulsing */}
        <View style={styles.loadingContainer}>
          <ActivityIndicator
            size="large"
            color={colorScheme === "dark" ? "#fff" : "#007AFF"}
          />
          <Text
            style={[
              styles.loadingText,
              { color: colorScheme === "dark" ? "#aaa" : "#666" },
            ]}
          >
            Memuat aplikasi...
          </Text>
        </View>

        {/* Version info */}
        <Text
          style={[
            styles.versionText,
            { color: colorScheme === "dark" ? "#666" : "#999" },
          ]}
        >
          v1.0.0
        </Text>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  logo: {
    width: 300,
    height: 300,
  },
  appName: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 10,
    letterSpacing: 1.5,
  },
  tagline: {
    fontSize: 16,
    fontStyle: "italic",
  },
  loadingContainer: {
    alignItems: "center",
    marginTop: 30,
  },
  loadingText: {
    marginTop: 15,
    fontSize: 15,
  },
  versionText: {
    position: "absolute",
    bottom: 30,
    fontSize: 12,
  },
});
