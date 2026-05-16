import React from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  ImageBackground, SafeAreaView, Dimensions,
} from "react-native";
import { router } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "@/constants";

const { height } = Dimensions.get("window");

export default function WelcomeScreen() {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={{ uri: "https://well-quetzal.10web.cloud/wp-content/uploads/2026/04/DSC04585-scaled.png" }}
        style={styles.bg}
        resizeMode="cover"
      >
        <LinearGradient
          colors={["rgba(0,0,0,0.3)", "transparent", "rgba(0,0,0,0.75)"]}
          style={StyleSheet.absoluteFill}
        />
        <SafeAreaView style={styles.safe}>
          {/* TOP BADGE */}
          <View style={styles.topBadge}>
            <Text style={styles.topBadgeText}>👨‍🍳 Stefan's Küche</Text>
          </View>

          {/* MAIN CONTENT */}
          <View style={styles.content}>
            <Text style={styles.headline}>
              Was hast du{"\n"}im Kühlschrank?
            </Text>
            <Text style={styles.sub}>
              Zutaten eingeben — Stefan findet das perfekte Rezept für dich.
            </Text>

            {/* STATS */}
            <View style={styles.statsRow}>
              {[["10+", "Rezepte"], ["30", "Neue/Monat"], ["∞", "Zugriff"]].map(([val, label]) => (
                <View key={label} style={styles.stat}>
                  <Text style={styles.statVal}>{val}</Text>
                  <Text style={styles.statLabel}>{label}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* BUTTONS */}
          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.primaryBtn}
              onPress={() => router.push("/register")}
              activeOpacity={0.85}
            >
              <Text style={styles.primaryBtnText}>Jetzt loslegen</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryBtn}
              onPress={() => router.push("/login")}
              activeOpacity={0.85}
            >
              <Text style={styles.secondaryBtnText}>Ich hab schon ein Konto</Text>
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  bg: { flex: 1, width: "100%", height: "100%" },
  safe: { flex: 1, justifyContent: "space-between", padding: 24 },
  topBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255,255,255,0.2)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 8,
    marginTop: 8,
  },
  topBadgeText: { color: "white", fontSize: 13, fontWeight: "700", letterSpacing: 1 },
  content: { flex: 1, justifyContent: "center" },
  headline: {
    fontSize: 42, fontWeight: "800", color: "white",
    lineHeight: 50, marginBottom: 14,
    textShadowColor: "rgba(0,0,0,0.8)", textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 8,
  },
  sub: {
    fontSize: 17, color: "rgba(255,255,255,0.88)", lineHeight: 25, marginBottom: 32,
    textShadowColor: "rgba(0,0,0,0.6)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4,
  },
  statsRow: { flexDirection: "row", gap: 28 },
  stat: {},
  statVal: { fontSize: 26, fontWeight: "800", color: "white", letterSpacing: -0.5,
    textShadowColor: "rgba(0,0,0,0.5)", textShadowOffset: { width: 0, height: 1 }, textShadowRadius: 4 },
  statLabel: { fontSize: 11, color: "rgba(255,255,255,0.65)", textTransform: "uppercase", letterSpacing: 1.5, marginTop: 2 },
  buttons: { gap: 12, paddingBottom: 8 },
  primaryBtn: {
    backgroundColor: COLORS.brand, borderRadius: 999,
    paddingVertical: 18, alignItems: "center",
    shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.3, shadowRadius: 16,
  },
  primaryBtnText: { color: "white", fontSize: 18, fontWeight: "800", letterSpacing: 0.3 },
  secondaryBtn: {
    borderRadius: 999, paddingVertical: 16, alignItems: "center",
    borderWidth: 2, borderColor: "rgba(255,255,255,0.8)",
  },
  secondaryBtnText: { color: "white", fontSize: 17, fontWeight: "700" },
});
