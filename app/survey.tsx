import { useRouter } from "expo-router";
import React from "react";
import { Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function survey() {
  const router = useRouter();

  return (
    <SafeAreaView>
      <View
        style={{
          justifyContent: "space-around",
          alignItems: "center",
          height: "100%",
        }}
      >
        <View style={{ gap: 8 }}>
          <Text style={{ color: "#9e9e9e" }}>
            Bagaimana kamu tahu tentang Techxperience?
          </Text>
          <View style={{ gap: 12 }}>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
            <TouchableOpacity>
              <View
                style={{
                  padding: 16,
                  backgroundColor: "#dedede",
                  borderRadius: 6,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text>Co-Founder</Text>
                <View
                  style={{
                    borderWidth: 1,
                    borderColor: "#000",
                    padding: 6,
                    borderRadius: 100,
                  }}
                >
                  {/* Ini bulad buat cekbox */}
                </View>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/(tabs)")}
          style={{
            width: "80%",
            backgroundColor: "#0086FF",
            paddingHorizontal: 24,
            paddingVertical: 16,
            borderRadius: 8,
          }}
        >
          <Text style={{ textAlign: "center" }}>Selesai</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
