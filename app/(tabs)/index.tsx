import { router } from "expo-router";
import { Bell, CircleUser, Search } from "lucide-react-native";
import React from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MainScreen() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      {/* HEADER SECTION */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 20,
          paddingVertical: 10,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <Text style={{ fontSize: 18, fontWeight: "800", color: "#0B73FF" }}>
            TECH
          </Text>
          <Text style={{ fontSize: 18, fontWeight: "800", color: "#1F2937" }}>
            XPERIENCE
          </Text>
        </View>
        <View style={{ flexDirection: "row", gap: 15 }}>
          <Bell
            size={24}
            color="#1F2937"
          />
          <Search size={24} color="#1F2937" />
          <CircleUser
            size={24}
            color="#1F2937"
            onPress={() => router.push("/profile")}
          />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* HERO BANNER */}
        <View
          style={{
            marginHorizontal: 20,
            marginTop: 10,
            height: 160,
            backgroundColor: "#0A0E27",
            borderRadius: 20,
            justifyContent: "center",
            alignItems: "center",
            overflow: "hidden",
          }}
        >
          <Text
            style={{
              color: "#34F5B5",
              fontSize: 10,
              fontWeight: "700",
              letterSpacing: 1,
            }}
          >
            BACKEND
          </Text>
          <Text style={{ color: "#fff", fontSize: 22, fontWeight: "900" }}>
            TECHNOLOGY
          </Text>
          <View
            style={{
              marginTop: 8,
              paddingHorizontal: 12,
              paddingVertical: 4,
              borderRadius: 15,
              borderWidth: 1,
              borderColor: "#ffffff66",
            }}
          >
            <Text style={{ color: "#fff", fontSize: 10 }}>DESIGN</Text>
          </View>
        </View>

        {/* QUICK MENU GRID */}
        <View
          style={{
            flexDirection: "row",
            flexWrap: "wrap",
            paddingHorizontal: 20,
            marginTop: 20,
            justifyContent: "space-between",
            gap: 10,
          }}
        >
          {[
            { label: "Modul Akademi", icon: "📚" },
            { label: "Community", icon: "👥" },
            { label: "Event Hackton", icon: "💼" },
            { label: "Chat CS", icon: "💬" },
          ].map((item, index) => (
            <TouchableOpacity
              key={index}
              style={{
                width: "48%",
                backgroundColor: "#F3F4F6",
                padding: 16,
                borderRadius: 12,
                flexDirection: "row",
                alignItems: "center",
                borderLeftWidth: 5,
                borderLeftColor: "#0B73FF",
              }}
            >
              <Text style={{ fontSize: 18, marginRight: 10 }}>{item.icon}</Text>
              <Text
                style={{ fontSize: 12, fontWeight: "700", color: "#374151" }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* SECTION: BELAJAR APA */}
        <View style={{ paddingHorizontal: 20, marginTop: 25 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <Text
              style={{ fontSize: 16, fontWeight: "bold", color: "#1F2937" }}
            >
              📖 Mau belajar apa ni
            </Text>
            <Text style={{ fontSize: 12, color: "#9CA3AF" }}>Lihat Semua</Text>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ gap: 15 }}
          >
            {[
              {
                title: "Dasar Belajar Design",
                desc: "Belajar design dari dasar",
                color: "#FDE68A",
              },
              {
                title: "Dasar Belajar MySQL",
                desc: "Belajar database dasar dulu",
                color: "#BFDBFE",
              },
            ].map((course, idx) => (
              <View
                key={idx}
                style={{
                  width: 200,
                  backgroundColor: "#fff",
                  borderRadius: 16,
                  borderWidth: 1,
                  borderColor: "#F3F4F6",
                  overflow: "hidden",
                  elevation: 2,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 1 },
                  shadowOpacity: 0.1,
                  shadowRadius: 2,
                }}
              >
                <View style={{ height: 100, backgroundColor: course.color }} />
                <View style={{ padding: 12 }}>
                  <Text
                    style={{
                      fontSize: 13,
                      fontWeight: "bold",
                      color: "#1F2937",
                    }}
                  >
                    {course.title}
                  </Text>
                  <Text
                    style={{ fontSize: 10, color: "#6B7280", marginTop: 4 }}
                  >
                    {course.desc}
                  </Text>
                  <TouchableOpacity
                    style={{ alignSelf: "flex-end", marginTop: 10 }}
                  >
                    <Text
                      style={{
                        fontSize: 10,
                        fontWeight: "bold",
                        color: "#9CA3AF",
                      }}
                    >
                      Mulai Belajar ▶
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* SECTION: PROGRAM TECHXPERIENCE */}
        <View style={{ paddingHorizontal: 20, marginTop: 25 }}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: 15,
            }}
          >
            <Text
              style={{ fontSize: 16, fontWeight: "bold", color: "#1F2937" }}
            >
              📅 Program Techxperience
            </Text>
            <Text style={{ fontSize: 12, color: "#9CA3AF" }}>Lihat Semua</Text>
          </View>

          <View
            style={{ flexDirection: "row", justifyContent: "space-between" }}
          >
            {[
              { name: "Career", icon: "🌱" },
              { name: "Usaha", icon: "🏗️" },
              { name: "Beasiswa", icon: "🎓" },
              { name: "Roadmap", icon: "🗺️" },
            ].map((prog, i) => (
              <View
                key={i}
                style={{
                  width: "23%",
                  backgroundColor: "#F3F4F6",
                  paddingVertical: 15,
                  borderRadius: 12,
                  alignItems: "center",
                  borderBottomWidth: 4,
                  borderBottomColor: "#0B73FF",
                }}
              >
                <Text style={{ fontSize: 20, marginBottom: 5 }}>
                  {prog.icon}
                </Text>
                <Text
                  style={{
                    fontSize: 8,
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  {prog.name}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
    </SafeAreaView>
  );
}
