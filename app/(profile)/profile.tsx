import React from "react";
import {
  StyleSheet,
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from "react-native";
import { Feather, Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

export default function AccountScreen() {
  // Data untuk menu list agar kode lebih rapi dan reusable
  const menuItems = [
    { id: "1", name: "Profil", icon: "user", library: "Feather" },
    { id: "2", name: "Notifikasi", icon: "bell", library: "Feather" },
    { id: "3", name: "Riwayat aktivitas", icon: "clock", library: "Feather" },
    {
      id: "4",
      name: "Kebijakan privasi",
      icon: "file-text",
      library: "Feather",
    },
    { id: "5", name: "Bantuan", icon: "help-circle", library: "Feather" },
  ];

  const renderIcon = (library: string, name: string, color: string) => {
    if (library === "MaterialCommunityIcons") {
      return (
        <MaterialCommunityIcons name={name as any} size={22} color={color} />
      );
    }
    return <Feather name={name as any} size={22} color={color} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* PROFILE INFO */}
        <View style={styles.profileSection}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
          <View style={styles.profileTextContainer}>
            <Text style={styles.profileName}>Maroon</Text>
            <Text style={styles.profileRole}>Graphic Design</Text>
          </View>
        </View>

        {/* STATS CARD */}
        <View style={styles.statsCard}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons name="bookshelf" size={24} color="#000" />
            <Text style={styles.statValue}>10</Text>
            <Text style={styles.statLabel}>Jumlah Modul</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statItem}>
            <Feather name="briefcase" size={24} color="#000" />
            <Text style={styles.statValue}>7</Text>
            <Text style={styles.statLabel}>Ikut Event</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.statItem}>
            <Feather name="shield" size={24} color="#000" />
            <Text style={styles.statValue}>367</Text>
            <Text style={styles.statLabel}>Total Sertifikat</Text>
          </View>
        </View>

        {/* MORA AI BANNER */}
        <View style={styles.aiCard}>
          <View style={styles.aiLeft}>
            <View style={styles.aiIconContainer}>
              <Feather name="command" size={18} color="#000" />
            </View>
            <Text style={styles.aiTitle}>Mora AI</Text>
          </View>
          <TouchableOpacity style={styles.aiButton}>
            <Text style={styles.aiButtonText}>Chat Mora AI</Text>
          </TouchableOpacity>
        </View>

        {/* SEPARATOR LINE */}
        <View style={styles.sectionSeparator} />

        {/* MENU LIST */}
        <View style={styles.menuSection}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem}>
              <View style={styles.menuIconContainer}>
                {renderIcon(item.library, item.icon, "#3B82F6")}
              </View>
              <Text style={styles.menuText}>{item.name}</Text>
            </TouchableOpacity>
          ))}

          {/* LOGOUT BUTTON */}
          <TouchableOpacity style={styles.logoutButton}>
            <Feather name="log-out" size={20} color="#EF4444" />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },
  scrollContent: {
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingVertical: 16,
  },
  backButton: {
    marginRight: 16,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#000000",
  },
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 24,
    marginTop: 16,
    marginBottom: 24,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#0F2C3D",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  profileTextContainer: {
    marginLeft: 16,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#000000",
  },
  profileRole: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 2,
  },
  statsCard: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    paddingVertical: 16,
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  statValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000000",
    marginTop: 8,
  },
  statLabel: {
    fontSize: 11,
    color: "#9CA3AF",
    marginTop: 2,
    textAlign: "center",
  },
  divider: {
    width: 1,
    height: "60%",
    backgroundColor: "#E5E7EB",
    alignSelf: "center",
  },
  aiCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 24,
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  aiLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  aiIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center",
  },
  aiTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#000000",
    marginLeft: 12,
  },
  aiButton: {
    backgroundColor: "#3B82F6",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  aiButtonText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
  },
  sectionSeparator: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginHorizontal: 24,
    marginTop: 24,
    marginBottom: 16,
  },
  menuSection: {
    paddingHorizontal: 24,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
  },
  menuIconContainer: {
    width: 32,
    alignItems: "flex-start",
  },
  menuText: {
    fontSize: 16,
    color: "#1F2937",
    fontWeight: "500",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#EF4444",
    borderRadius: 20,
    paddingVertical: 12,
    marginTop: 24,
  },
  logoutText: {
    color: "#EF4444",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 8,
  },
});
