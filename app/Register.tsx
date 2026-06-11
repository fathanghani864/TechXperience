import {  useRouter, } from "expo-router";
import { AntDesign, FontAwesome } from "@expo/vector-icons"; // Pastikan sudah install expo-icons
import { Image } from "expo-image";
import React from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Register() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.innerContainer}>
        {/* 1. Logo */}
        <View style={styles.logoContainer}>
          <Image
            source={require("@/assets/images/427ddce65ac99bbd5b9bfa58e9a4aa8169d39db7.png")} // Sesuaikan path logo TechXperience
            style={styles.logo}
            contentFit="contain"
          />
        </View>

        {/* 2. Input Email */}
        <View>
          <TextInput
            placeholder="Masukan Email"
            placeholderTextColor="#9CA3AF"
            style={styles.input}
          />
        </View>

        {/* 3. Tombol Register */}
        <TouchableOpacity style={styles.registerButton} onPress={() => router.push("/confirmscreen")}>
          <Text style={styles.registerButtonText}>Register</Text>
        </TouchableOpacity>

        {/* 4. Separator "Atau mau masuk melalui?" */}
        <View style={styles.separatorContainer}>
          <View style={styles.line} />
          <Text style={styles.separatorText}>Atau mau masuk melalui?</Text>
          <View style={styles.line} />
        </View>

        {/* 5. Social Login Buttons */}
        <TouchableOpacity style={styles.socialButton}>
          <AntDesign
            name="google"
            size={24}
            color="#EA4335"
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Masuk dengan Google</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.socialButton}>
          <FontAwesome
            name="facebook-square"
            size={24}
            color="#1877F2"
            style={styles.socialIcon}
          />
          <Text style={styles.socialButtonText}>Masuk dengan Facebook</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: "center",
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 32,
  },
  logo: {
    width: 200,
    height: 50,
  },
  input: {
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    marginBottom: 16,
    color: "#374151",
  },
  registerButton: {
    backgroundColor: "#007AFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 40,
  },
  registerButtonText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 18,
    fontWeight: "600",
  },
  separatorContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: "#E5E7EB",
  },
  separatorText: {
    marginHorizontal: 10,
    color: "#9CA3AF",
    fontSize: 14,
  },
  socialButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
    padding: 14,
    marginBottom: 16,
    backgroundColor: "#fff",
    // Shadow untuk iOS & Android
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  socialIcon: {
    marginRight: 12,
  },
  socialButtonText: {
    fontSize: 16,
    color: "#4B5563",
    fontWeight: "500",
  },
});
