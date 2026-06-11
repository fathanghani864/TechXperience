import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  ScrollView,
  Image,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons, Octicons } from "@expo/vector-icons";

export default function NewsScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("Entertaiment");

  const categories = [
    "News",
    "Entertaiment",
    "Sports",
    "Politics",
    "Fashion",
    "Economics",
  ];

  // 2 Data Berita Utama (Horizontal Slider)
  const featuredNews = [
    {
      id: "f1",
      title: "Arsenal meriamnya diganti",
      reporter: "Reporter Mas",
      time: "17 Jam lalu",
      likes: "2,9 k",
      image: "https://picsum.photos/id/10/300/200", // Ganti dengan local image atau URL aset asli kamu
    },
    {
      id: "f2",
      title: "Ryzen comeback, join AE",
      reporter: "Reporter Mas",
      time: "17 Jam lalu",
      likes: "2,9 k",
      image: "https://picsum.photos/id/20/300/200",
    },
  ];

  // 3 Data Berita Trending (Vertical List) - Total minimal 5 Berita
  const trendingNews = [
    {
      id: "t1",
      category: "Sports",
      title: "Matahari turunin aja, biar king MU yang bersinar",
      date: "26 Januari 2026",
      likes: "29k",
      image: "https://picsum.photos/id/30/150/150",
    },
    {
      id: "t2",
      category: "Sports",
      title: "Hal paling memalukan di dunia di bobol Christiano Dorgu",
      date: "26 Januari 2026",
      likes: "29k",
      image: "https://picsum.photos/id/40/150/150",
    },
    {
      id: "t3",
      category: "Sports",
      title: "Sudah waktunya king MU tampil",
      date: "26 Januari 2026",
      likes: "29k",
      image: "https://picsum.photos/id/50/150/150",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* HEADER */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          paddingHorizontal: 24,
          paddingVertical: 16,
        }}
      >
        <View style={{ flexDirection: "row", alignItems: "center" }}>
          <TouchableOpacity style={{ marginRight: 16 }}>
            <Feather name="arrow-left" size={24} color="#000000" />
          </TouchableOpacity>
          <Text style={{ fontSize: 24, fontWeight: "700", color: "#000000" }}>
            News
          </Text>
        </View>
        <TouchableOpacity>
          <Feather name="settings" size={24} color="#000000" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* SEARCH BAR */}
        <View style={{ paddingHorizontal: 24, marginBottom: 16 }}>
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              backgroundColor: "#FFFFFF",
              borderWidth: 1,
              borderColor: "#E5E7EB",
              borderRadius: 12,
              paddingHorizontal: 16,
              height: 48,
            }}
          >
            <TextInput
              placeholder="Search"
              placeholderTextColor="#9CA3AF"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={{ flex: 1, fontSize: 14, color: "#000000" }}
            />
            <Feather name="search" size={18} color="#9CA3AF" />
          </View>
        </View>

        {/* HORIZONTAL CATEGORIES */}
        <View style={{ marginBottom: 24 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {categories.map((cat) => {
              const isActive = cat === activeCategory;
              return (
                <TouchableOpacity
                  key={cat}
                  onPress={() => setActiveCategory(cat)}
                  style={{ marginRight: 20, paddingBottom: 6 }}
                >
                  <Text
                    style={{
                      fontSize: 15,
                      fontWeight: isActive ? "700" : "500",
                      color: isActive ? "#000000" : "#9CA3AF",
                    }}
                  >
                    {cat}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        {/* FEATURED NEWS SLIDER (HORIZONTAL GRID) */}
        <View style={{ marginBottom: 24 }}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 24 }}
          >
            {featuredNews.map((item) => (
              <View
                key={item.id}
                style={{
                  width: 200,
                  backgroundColor: "#F3F4F6",
                  borderRadius: 16,
                  marginRight: 16,
                  overflow: "hidden",
                }}
              >
                <Image
                  source={{ uri: item.image }}
                  style={{
                    width: "100%",
                    height: 120,
                    backgroundColor: "#E5E7EB",
                  }}
                />
                <View style={{ padding: 12 }}>
                  <Text
                    numberOfLines={2}
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: "#1F2937",
                      height: 36,
                    }}
                  >
                    {item.title}
                  </Text>

                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      marginTop: 8,
                      justifyContent: "space-between",
                    }}
                  >
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        flex: 1,
                      }}
                    >
                      <View
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 10,
                          backgroundColor: "#9CA3AF",
                          justifyContent: "center",
                          alignItems: "center",
                          marginRight: 6,
                        }}
                      >
                        <Feather name="user" size={10} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text
                          numberOfLines={1}
                          style={{
                            fontSize: 9,
                            fontWeight: "600",
                            color: "#1F2937",
                          }}
                        >
                          {item.reporter}
                        </Text>
                        <Text style={{ fontSize: 8, color: "#9CA3AF" }}>
                          {item.time}
                        </Text>
                      </View>
                    </View>

                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <Feather name="bookmark" size={14} color="#000000" />
                      <Text
                        style={{ fontSize: 8, color: "#4B5563", marginLeft: 2 }}
                      >
                        {item.likes}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* TRENDING NEWS SECTION */}
        <View style={{ paddingHorizontal: 24 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: "700",
              color: "#000000",
              marginBottom: 16,
            }}
          >
            Trending News.
          </Text>

          {/* VERTICAL LIST CARD */}
          {trendingNews.map((item) => (
            <View
              key={item.id}
              style={{
                flexDirection: "row",
                backgroundColor: "#F3F4F6",
                borderRadius: 16,
                marginBottom: 16,
                overflow: "hidden",
              }}
            >
              <Image
                source={{ uri: item.image }}
                style={{ width: 120, height: 120, backgroundColor: "#E5E7EB" }}
              />
              <View
                style={{
                  flex: 1,
                  padding: 12,
                  justifyContent: "space-between",
                }}
              >
                <View>
                  <Text
                    style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 4 }}
                  >
                    {item.category}
                  </Text>
                  <Text
                    numberOfLines={3}
                    style={{
                      fontSize: 13,
                      fontWeight: "700",
                      color: "#000000",
                      lineHeight: 18,
                    }}
                  >
                    {item.title}
                  </Text>
                </View>

                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text style={{ fontSize: 11, color: "#9CA3AF" }}>
                    {item.date}
                  </Text>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Ionicons name="heart-outline" size={16} color="#EF4444" />
                    <Text
                      style={{ fontSize: 12, color: "#4B5563", marginLeft: 4 }}
                    >
                      {item.likes}
                    </Text>
                  </View>
                </View>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>

    </SafeAreaView>
  );
}
