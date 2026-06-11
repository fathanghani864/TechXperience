  import { View, Text, TouchableOpacity } from "react-native";
  import React from "react";
  import { Image } from "expo-image";
  import { SafeAreaView } from "react-native-safe-area-context";
  import { router } from "expo-router";

  export default function Index() {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          {/* Logo Section */}
          <View style={{ alignItems: "center", marginTop: 40 }}>
            <Image
              source={require("@/assets/images/427ddce65ac99bbd5b9bfa58e9a4aa8169d39db7.png")}
              style={{
                width: 280,
                height: 280,
              }}
              contentFit="contain"
            />
          </View>

          {/* Text Section */}
          <View style={{ paddingHorizontal: 24 }}>
            <Text
              style={{
                fontSize: 22,
                fontWeight: "700",
                textAlign: "center",
                marginBottom: 12,
              }}
            >
              Belajar Technology {"\n"}& Dapatkan Pengalamannya
            </Text>

            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                textAlign: "center",
                lineHeight: 20,
              }}
            >
              Belajar di Techxperience ini kamu dapat belajar berbagai bidang
              teknologi seperti pemrograman, desain grafis, dan jaringan.
            </Text>
          </View>

          {/* Button Section */}
          <View style={{ paddingHorizontal: 24, marginBottom: 24 }}>
            <TouchableOpacity
              onPress={() => router.push("/Register")}
              style={{
                backgroundColor: "#34F5B5",
                paddingVertical: 14,
                borderRadius: 10,
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#000" }}>
                Mulai Belajar Sekarang
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/login")}
              style={{
                backgroundColor: "#0B73FF",
                paddingVertical: 14,
                borderRadius: 10,
                alignItems: "center",
              }}
            >
              <Text style={{ fontSize: 16, fontWeight: "600", color: "#fff" }}>
                Masuk
              </Text>
            </TouchableOpacity>

            <Text
              style={{
                fontSize: 12,
                color: "#6B7280",
                textAlign: "center",
                marginTop: 12,
              }}
            >
              #Dari 1 Baris Pertama, Sampai 1 Project Pertama
            </Text>
          </View>
        </View>
      </SafeAreaView>
    );
  }
