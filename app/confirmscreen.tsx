import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function confirmEmail() {
  const router = useRouter();

  return (
    <SafeAreaView>
      <View
        style={{
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          height: "100%",
        }}
      >
        <View>
          <Text style={{ fontSize: 24, fontWeight: "bold" }}>
            Cek Email Kamu!
          </Text>
          <Text style={{ color: "#b6b6b6" }}>
            Masukan kode verifikasi yang diterima di email
          </Text>
        </View>
        <View
          style={{
            flexDirection: "row",
            gap: 8,
            justifyContent: "space-between",
            width: "80%",
          }}
        >
          <View
            style={{
              borderWidth: 1,
              borderColor: "#b6b6b6",
              paddingHorizontal: 20,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#000", fontSize: 24 }}> - </Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#b6b6b6",
              paddingHorizontal: 20,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#000", fontSize: 24 }}> - </Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#b6b6b6",
              paddingHorizontal: 20,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#000", fontSize: 24 }}> - </Text>
          </View>
          <View
            style={{
              borderWidth: 1,
              borderColor: "#b6b6b6",
              paddingHorizontal: 20,
              paddingVertical: 8,
              borderRadius: 8,
            }}
          >
            <Text style={{ color: "#000", fontSize: 24 }}> - </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/survey")}
          style={{
            width: "80%",
            backgroundColor: "#0086FF",
            paddingHorizontal: 24,
            paddingVertical: 16,
            borderRadius: 8,
          }}
        >
          <Text style={{ textAlign: "center" }}>Lanjut</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
