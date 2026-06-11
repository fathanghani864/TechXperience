import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Feather, Ionicons, MaterialIcons, Octicons } from "@expo/vector-icons";

export default function MembershipScreen() {
  // Data dummy untuk langkah-langkah penukaran poin
  const steps = [
    {
      id: "1",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
    },
    {
      id: "2",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
    },
    {
      id: "3",
      text: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the",
    },
  ];

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <StatusBar barStyle="light-content" backgroundColor="#0F2C3D" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      >
        {/* HEADER SECTION (DARK BACKGROUND) */}
        <View
          style={{
            backgroundColor: "#0F2C3D",
            paddingHorizontal: 24,
            paddingTop: 16,
            paddingBottom: 60,
          }}
        >
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <TouchableOpacity>
              <Feather name="arrow-left" size={24} color="#FFFFFF" />
            </TouchableOpacity>
            <Text style={{ fontSize: 20, fontWeight: "700", color: "#FFFFFF" }}>
              Membership
            </Text>
            <TouchableOpacity>
              <Feather name="settings" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <View style={{ marginTop: 32 }}>
            <Text style={{ fontSize: 14, color: "#9CA3AF" }}>
              Your the best,
            </Text>
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: "#FFFFFF",
                marginTop: 4,
              }}
            >
              Kamu mau membership dan bayar, orang kaya...
            </Text>
          </View>
        </View>

        {/* OVERLAPPING MEMBERSHIP CARD */}
        <View
          style={{ paddingHorizontal: 24, marginTop: -40, marginBottom: 20 }}
        >
          <View
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: 16,
              padding: 16,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.1,
              shadowRadius: 12,
              elevation: 4,
            }}
          >
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              {/* Badge Icon */}
              <View
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 8,
                  backgroundColor: "#FBBF24",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <MaterialIcons name="gavel" size={24} color="#FFFFFF" />
              </View>

              {/* Card Info */}
              <View style={{ flex: 1, marginLeft: 16 }}>
                <View
                  style={{
                    flexDirection: "row",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <Text
                    style={{
                      fontSize: 16,
                      fontWeight: "700",
                      color: "#1F2937",
                    }}
                  >
                    Gold
                  </Text>
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "700",
                      color: "#FBBF24",
                    }}
                  >
                    3021 Points
                  </Text>
                </View>
                <Text
                  style={{
                    fontSize: 11,
                    color: "#4B5563",
                    marginTop: 4,
                    marginBottom: 8,
                  }}
                >
                  Dapatkan 403 points lagi naik ke Platinum
                </Text>

                {/* Progress Bar */}
                <View
                  style={{
                    height: 6,
                    backgroundColor: "#E5E7EB",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <View
                    style={{
                      height: "100%",
                      backgroundColor: "#0F2C3D",
                      width: "75%",
                    }}
                  />
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* INFO / INPUT BANNER */}
        <View
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 12,
            paddingVertical: 14,
            paddingHorizontal: 16,
            marginHorizontal: 24,
            marginBottom: 20,
          }}
        >
          <Text style={{ fontSize: 13, color: "#D1D5DB", fontWeight: "500" }}>
            Tukarkan points yang kamu dapat menjadi uang
          </Text>
        </View>

        {/* HOW TO REDEEM SECTION */}
        <View
          style={{
            borderWidth: 1,
            borderColor: "#E5E7EB",
            borderRadius: 16,
            marginHorizontal: 24,
            padding: 16,
            marginBottom: 24,
          }}
        >
          <Text
            style={{
              fontSize: 15,
              fontWeight: "700",
              color: "#0F2C3D",
              marginBottom: 16,
            }}
          >
            Cara tukar points
          </Text>

          {steps.map((item, index) => {
            const isLastItem = index === steps.length - 1;
            return (
              <View
                key={item.id}
                style={{
                  flexDirection: "row",
                  paddingVertical: 16,
                  alignItems: "center",
                  borderBottomWidth: isLastItem ? 0 : 1,
                  borderColor: "#F3F4F6",
                }}
              >
                <View
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    backgroundColor: "#E5E7EB",
                    justifyContent: "center",
                    alignItems: "center",
                    marginRight: 16,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 14,
                      fontWeight: "700",
                      color: "#1F2937",
                    }}
                  >
                    {item.id}
                  </Text>
                </View>
                <Text
                  style={{
                    flex: 1,
                    fontSize: 12,
                    color: "#9CA3AF",
                    lineHeight: 18,
                  }}
                >
                  {item.text}
                </Text>
              </View>
            );
          })}
        </View>

        {/* FAQ BUTTON */}
        <TouchableOpacity
          style={{
            backgroundColor: "#0F2C3D",
            borderRadius: 12,
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 16,
            marginHorizontal: 24,
          }}
        >
          <Text style={{ color: "#FFFFFF", fontSize: 14, fontWeight: "700" }}>
            FAQ
          </Text>
          <Feather name="arrow-right" size={20} color="#FFFFFF" />
        </TouchableOpacity>
      </ScrollView>

  
    </SafeAreaView>
  );
}
