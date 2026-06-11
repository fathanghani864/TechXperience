import { router } from "expo-router";
import React from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Akademi() {
  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: "#fff", paddingHorizontal: 16 }}
    >
      <Text style={{ fontSize: 24, fontWeight: "700", marginVertical: 14 }}>
        Akademi
      </Text>

      <FlatList
        data={[
          {
            id: "1",
            category: "Keuangan bisnis",
            title: "Introduction of Financial Statement I",
            module: "4 Module",
            rating: "4.5 (1000)",
            type: "Free",
          },
          {
            id: "2",
            category: "Investasi Usaha",
            title: "Introduction of Venture Capital",
            module: "4 Module",
            rating: "4.5 (823)",
            type: "Pro",
          },
          {
            id: "3",
            category: "Branding",
            title: "Importance of Branding",
            module: "5 Module",
            rating: "4.5 (26783)",
            type: "Pro",
          },
          {
            id: "4",
            category: "Marketing",
            title: "How to Use Sales Promotion",
            module: "5 Module",
            rating: "4.5 (351)",
            type: "Pro",
          },
          {
            id: "5",
            category: "Keuangan bisnis",
            title: "Introduction of Financial Statement II",
            module: "4 Module",
            rating: "4.5 (7892)",
            type: "Pro",
          },
          {
            id: "6",
            category: "Keuangan Pribadi",
            title: "Personal Finance Management",
            module: "4 Module",
            rating: "4.8 (254)",
            type: "Pro",
          },
        ]}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingBottom: 24 }}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => router.push("/(akademi)/detail-akademi")}
            style={{
              flexDirection: "row",
              marginBottom: 20,
              alignItems: "center",
            }}
          >
            {/* Thumbnail */}
            <View
              style={{
                width: 130,
                height: 95,
                borderRadius: 14,
                backgroundColor: "#e5e5e5",
                marginRight: 14,
                justifyContent: "flex-end",
                alignItems: "flex-end",
                padding: 10,
              }}
            >
              <View
                style={{
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 14,
                  backgroundColor: item.type === "Free" ? "#f8caca" : "#f3c98b",
                }}
              >
                <Text
                  style={{
                    fontSize: 13,
                    fontWeight: "700",
                    color: item.type === "Free" ? "#c0392b" : "#7a4a00",
                  }}
                >
                  {item.type}
                </Text>
              </View>
            </View>

            {/* Content */}
            <View style={{ flex: 1 }}>
              <Text style={{ fontSize: 13, color: "#999", marginBottom: 4 }}>
                {item.category}
              </Text>
              <Text
                style={{
                  fontSize: 17,
                  fontWeight: "700",
                  color: "#111",
                  marginBottom: 4,
                }}
                numberOfLines={2}
              >
                {item.title}
              </Text>
              <Text style={{ fontSize: 14, color: "#777", marginBottom: 6 }}>
                {item.module}
              </Text>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <Text
                  style={{ color: "#f4c430", fontSize: 14, marginRight: 6 }}
                >
                  ★
                </Text>
                <Text style={{ fontSize: 14, color: "#555" }}>
                  {item.rating}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />
    </SafeAreaView>
  );
}
