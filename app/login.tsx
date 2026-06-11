import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { SafeAreaView } from "react-native-safe-area-context";
import Checkbox from "expo-checkbox";
import { router } from "expo-router";

export default function Login() {
  const [remember, setRemember] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <View style={{ flex: 1, paddingHorizontal: 24 }}>
        {/* Logo */}
        <View style={{ marginTop: 40, marginBottom: 32 }}>
          <Image
            source={require("@/assets/images/427ddce65ac99bbd5b9bfa58e9a4aa8169d39db7.png")}
            style={{ width: 160, height: 40 }}
            contentFit="contain"
          />
        </View>

        {/* Email */}
        <TextInput
          placeholder="Masukan Email"
          placeholderTextColor="#9CA3AF"
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 10,
            paddingVertical: 14,
            paddingHorizontal: 16,
            marginBottom: 14,
          }}
        />

        {/* Password */}
        <TextInput
          placeholder="Masukan Password"
          placeholderTextColor="#9CA3AF"
          secureTextEntry
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 10,
            paddingVertical: 14,
            paddingHorizontal: 16,
          }}
        />

        {/* Remember & Forgot */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            marginVertical: 14,
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <Checkbox
              value={remember}
              onValueChange={setRemember}
              color={remember ? "#0B73FF" : undefined}
            />
            <Text style={{ marginLeft: 8, color: "#6B7280" }}>
              Ingat aku ya
            </Text>
          </View>

          <TouchableOpacity>
            <Text style={{ color: "#0B73FF", fontWeight: "600" }}>
              Lupa Password?
            </Text>
          </TouchableOpacity>
        </View>

        {/* Button Login */}
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={{
            backgroundColor: "#0B73FF",
            paddingVertical: 14,
            borderRadius: 10,
            alignItems: "center",
            marginBottom: 16,
          }}
        >
          <Text style={{ color: "#fff", fontSize: 16, fontWeight: "600" }}>
            Masuk
          </Text>
        </TouchableOpacity>

        {/* Register */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "center",
            marginBottom: 24,
          }}
        >
          <Text style={{ color: "#6B7280" }}>Belum punya akun? </Text>
          <TouchableOpacity onPress={() => router.push("/Register")}>
            <Text style={{ color: "#0B73FF", fontWeight: "600" }}>
              Daftar dulu!
            </Text>
          </TouchableOpacity>
        </View>

        {/* Divider */}
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            marginBottom: 20,
          }}
        >
          <View style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }} />
          <Text style={{ marginHorizontal: 10, color: "#9CA3AF" }}>
            Atau mau masuk melalui?
          </Text>
          <View style={{ flex: 1, height: 1, backgroundColor: "#E5E7EB" }} />
        </View>

        {/* Google */}
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 10,
            paddingVertical: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: 12,
          }}
        >
          <Image
            source={require("@/assets/images/512px-Google_Favicon_2025.svg.png")}
            style={{ width: 20, height: 20, marginRight: 10 }}
          />
          <Text style={{ fontSize: 14 }}>Masuk dengan Google</Text>
        </TouchableOpacity>

        {/* Facebook */}
        <TouchableOpacity
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 10,
            paddingVertical: 14,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            source={require("@/assets/images/Facebook_logo_(square).png")}
            style={{ width: 20, height: 20, marginRight: 10 }}
          />
          <Text style={{ fontSize: 14 }}>Masuk dengan Facebook</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
