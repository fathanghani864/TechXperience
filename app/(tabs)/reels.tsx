import { Bookmark, Heart, MessageCircle, Send } from "lucide-react-native";
import React, { useState } from "react";
import {
  ImageBackground,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Explore() {
  const [count, setCount] = useState(0);

  const Tambah = () => {
    setCount(count + 1);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F0F0F0" }}>
      {/* Search Bar */}
      <View style={{ paddingHorizontal: 12, paddingTop: 6 }}>
        <View
          style={{
            backgroundColor: "#E6E6E6",
            borderRadius: 20,
            paddingHorizontal: 12,
            height: 36,
            justifyContent: "center",
          }}
        >
          <TextInput
            placeholder="For Your Page"
            style={{
              fontSize: 13,
              color: "#555",
            }}
          />
        </View>
      </View>

      {/* Main Area as Image */}
      <View style={{ flex: 1, position: "relative" }}>
        <ImageBackground
          source={{ uri: "https://picsum.photos/500/800" }} // ganti dengan gambar kamu
          resizeMode="cover"
          style={{
            flex: 1,
            marginHorizontal: 12,
            marginTop: 8,
            borderRadius: 16,
            overflow: "hidden",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {/* Play Button */}
          <TouchableOpacity
            style={{
              width: 60,
              height: 60,
              borderRadius: 30,
              backgroundColor: "#FFFFFF",
              justifyContent: "center",
              alignItems: "center",
              transform: [{ rotate: "90deg" }],
            }}
          >
            <Text style={{ fontSize: 26, color: "#000" }}>▶</Text>
          </TouchableOpacity>

          {/* Bottom Text inside image */}
          <View
            style={{
              position: "absolute",
              bottom: 16,
              left: 16,
            }}
          >
            <Text style={{ fontSize: 14, fontWeight: "600", color: "#fff" }}>
              Kamu akan mendapatkan:
            </Text>
            <Text style={{ fontSize: 12, color: "#eee", marginTop: 2 }}>
              Mendapatkan sertifikat dan keuntungan lainnya
            </Text>
          </View>
        </ImageBackground>

        {/* Right Actions */}
        <View
          style={{
            position: "absolute",
            right: 8,
            top: "35%",
            alignItems: "center",
            gap: 18,
          }}
        >
          <TouchableOpacity onPress={Tambah}>
            <View style={{ alignItems: "center" }}>
              <Heart size={26} color="#fff" />
              <Text style={{ fontSize: 12, color: "#fff" }}>{count}</Text>
            </View>
          </TouchableOpacity>

          <MessageCircle size={26} color="#fff" />
          <Send size={26} color="#fff" />
          <Bookmark size={26} color="#fff" />
        </View>
      </View>
    </SafeAreaView>
  );
}
