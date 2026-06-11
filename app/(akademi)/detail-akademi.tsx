import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  StyleSheet,
} from "react-native";
import {
  SafeAreaView,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

// =====================
// Types
// =====================
interface LessonItemProps {
  number: string;
  title: string;
  type: "Video" | "Attachment" | "Quiz";
}

// =====================
// Lesson Item Component
// =====================
const LessonItem: React.FC<LessonItemProps> = ({ number, title, type }) => (
  <View style={styles.lessonContainer}>
    <View style={styles.lessonIconPlaceholder} />
    <View style={styles.lessonTextWrapper}>
      <Text style={styles.lessonTitle} numberOfLines={2}>
        {number === "3" || number === "4"
          ? title
          : `Lesson ${number} - ${title}`}
      </Text>
      <Text style={styles.lessonType}>{type}</Text>
    </View>
  </View>
);

// =====================
// Main Screen
// =====================
const AcademyDetailScreen: React.FC = () => {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => {
            if (navigation.canGoBack()) {
              navigation.goBack();
            }
          }}
        >
          <Feather name="arrow-left" size={24} color="#1e293b" />
          <Text style={styles.headerTitle}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Ionicons name="notifications-outline" size={24} color="#1e293b" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 140 }}
      >
        {/* Video Placeholder */}
        <View style={styles.videoPlaceholder}>
          <View style={styles.playButtonCircle}>
            <Ionicons name="play" size={32} color="black" />
          </View>
        </View>

        {/* Content */}
        <View style={styles.contentPadding}>
          <Text style={styles.courseTitle}>
            Introduction of Financial Statement
          </Text>

          <Text style={styles.courseDescription}>
            Bergabung dengan kelar mahir menjadi frontend dev, maka kamu sudah
            mendapatkan fundamental menjadi seorang programmer, dan pada kelas
            ini kamu akan mendalami itu.
          </Text>

          {/* Stats */}
          <View style={styles.statsBar}>
            <View style={styles.rowCenter}>
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text style={styles.statsText}>4.5 (823)</Text>
            </View>
            <Text style={styles.statsText}>4 Module</Text>
            <Text style={styles.statsText}>Programmer</Text>
          </View>

          {/* Module Card */}
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <View>
                <Text style={styles.moduleLabel}>Module 1</Text>
                <Text style={styles.moduleTitle}>
                  Fundamentals for financial
                </Text>
                <Text style={styles.durationText}>30 minutes</Text>
              </View>
              <View style={styles.checkCircle}>
                <Ionicons name="checkmark" size={16} color="white" />
              </View>
            </View>

            {/* Lessons */}
            <View style={styles.lessonListPadding}>
              <LessonItem
                number="1"
                title="Identifying the Need: Market Research Essentials"
                type="Video"
              />
              <LessonItem
                number="2"
                title="Building a Solid Business Model Canvas"
                type="Video"
              />
              <LessonItem number="3" title="Lesson 3" type="Attachment" />
              <LessonItem number="4" title="Lesson 4" type="Quiz" />
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Footer */}
      <View style={[styles.footer, { paddingBottom: 20 + insets.bottom }]}>
        <TouchableOpacity style={styles.primaryButton}>
          <Text style={styles.buttonText}>Ikuti Kelas</Text>
          <Feather name="arrow-right" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// =====================
// Styles
// =====================
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: { flexDirection: "row", alignItems: "center" },
  headerTitle: {
    marginLeft: 16,
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
  },

  videoPlaceholder: {
    width: "100%",
    aspectRatio: 16 / 9,
    backgroundColor: "#d1d5db",
    alignItems: "center",
    justifyContent: "center",
  },
  playButtonCircle: {
    width: 64,
    height: 64,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#fff",
  },

  contentPadding: { padding: 20 },
  courseTitle: { fontSize: 24, fontWeight: "bold", color: "#0f172a" },
  courseDescription: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 8,
    lineHeight: 20,
  },

  statsBar: {
    flexDirection: "row",
    marginTop: 16,
    alignItems: "center",
    gap: 16,
  },
  rowCenter: { flexDirection: "row", alignItems: "center" },
  statsText: { fontSize: 12, color: "#94a3b8", marginLeft: 4 },

  card: {
    marginTop: 24,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    borderRadius: 16,
    backgroundColor: "#fff",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    overflow: "hidden",
  },
  cardHeader: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  moduleLabel: { fontSize: 12, fontWeight: "bold", color: "#1e293b" },
  moduleTitle: { fontSize: 16, fontWeight: "600", color: "#334155" },
  durationText: { fontSize: 12, color: "#94a3b8" },

  checkCircle: {
    backgroundColor: "#94a3b8",
    borderRadius: 12,
    padding: 4,
  },

  lessonListPadding: { padding: 16 },
  lessonContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  lessonIconPlaceholder: {
    width: 48,
    height: 48,
    backgroundColor: "#d1d5db",
    borderRadius: 24,
    marginRight: 16,
  },
  lessonTextWrapper: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#f8fafc",
    paddingBottom: 16,
  },
  lessonTitle: { fontSize: 14, fontWeight: "bold", color: "#1e293b" },
  lessonType: { fontSize: 12, color: "#94a3b8", marginTop: 4 },

  footer: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    paddingHorizontal: 20,
    backgroundColor: "rgba(255,255,255,0.95)",
  },
  primaryButton: {
    backgroundColor: "#0f172a",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
  },
  buttonText: { color: "#fff", fontWeight: "bold", fontSize: 16 },
});

export default AcademyDetailScreen;
