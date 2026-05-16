import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { COLORS } from "@/constants";

export default function RezeptScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const rezept = data ? JSON.parse(data) : null;
  const [tab, setTab] = useState<"zutaten" | "schritte">("zutaten");
  const [portionen, setPortionen] = useState(rezept?.portions || 2);

  if (!rezept) return null;
  const matchPct = Math.round(rezept.score * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>

        {/* HERO */}
        <View style={styles.hero}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backText}>← Zurück</Text>
          </TouchableOpacity>

          <Text style={styles.heroEmoji}>{rezept.emoji}</Text>
          <View style={[styles.katBadge, { backgroundColor: rezept.katColor }]}>
            <Text style={styles.katText}>{rezept.kat}</Text>
          </View>
          <Text style={styles.heroTitle}>{rezept.title}</Text>
          <Text style={styles.heroDesc}>{rezept.desc}</Text>

          {/* META */}
          <View style={styles.metaRow}>
            {[["⏱", rezept.time], ["🔥", `${rezept.kcal} kcal`], ["📊", rezept.schwierigkeit], ["✅", `${matchPct}% Match`]].map(([icon, val]) => (
              <View key={String(val)} style={styles.metaChip}>
                <Text style={styles.metaChipText}>{icon} {val}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={styles.body}>

          {/* FEHLENDE ZUTATEN */}
          {rezept.missing && rezept.missing.length > 0 && (
            <View style={styles.missingBox}>
              <Text style={styles.missingTitle}>📋 Noch besorgen:</Text>
              {rezept.missing.map((m: string) => (
                <Text key={m} style={styles.missingItem}>• {m}</Text>
              ))}
            </View>
          )}

          {/* PORTIONEN */}
          <View style={styles.portionenRow}>
            <Text style={styles.portionenLabel}>Portionen</Text>
            <View style={styles.portionenControls}>
              <TouchableOpacity
                onPress={() => setPortionen(Math.max(1, portionen - 1))}
                style={styles.portionenBtn}
              >
                <Text style={styles.portionenBtnText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.portionenNum}>{portionen}</Text>
              <TouchableOpacity
                onPress={() => setPortionen(portionen + 1)}
                style={[styles.portionenBtn, styles.portionenBtnActive]}
              >
                <Text style={[styles.portionenBtnText, { color: "white" }]}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* TABS */}
          <View style={styles.tabs}>
            {[["zutaten", "Zutaten"], ["schritte", "Zubereitung"]].map(([key, label]) => (
              <TouchableOpacity
                key={key}
                onPress={() => setTab(key as any)}
                style={[styles.tab, tab === key && styles.tabActive]}
              >
                <Text style={[styles.tabText, tab === key && styles.tabTextActive]}>{label}</Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* ZUTATEN */}
          {tab === "zutaten" && (
            <View style={styles.card}>
              {rezept.zutaten_liste.map((z: string, i: number) => (
                <View key={i} style={[styles.row, i < rezept.zutaten_liste.length - 1 && styles.rowBorder]}>
                  <Text style={styles.rowText}>{z}</Text>
                </View>
              ))}
            </View>
          )}

          {/* SCHRITTE */}
          {tab === "schritte" && (
            <View style={{ gap: 10 }}>
              {rezept.schritte.map((schritt: string, i: number) => (
                <View key={i} style={styles.schritt}>
                  <View style={styles.schrittNum}>
                    <Text style={styles.schrittNumText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.schrittText}>{schritt}</Text>
                </View>
              ))}
            </View>
          )}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.sand },
  hero: { backgroundColor: COLORS.brand, padding: 24, paddingBottom: 28 },
  backBtn: { marginBottom: 16 },
  backText: { color: "rgba(255,255,255,0.85)", fontSize: 15, fontWeight: "700" },
  heroEmoji: { fontSize: 52, marginBottom: 12 },
  katBadge: { alignSelf: "flex-start", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, marginBottom: 10 },
  katText: { fontSize: 10, fontWeight: "700", color: "white", textTransform: "uppercase", letterSpacing: 0.8 },
  heroTitle: { fontSize: 26, fontWeight: "800", color: "white", marginBottom: 8, lineHeight: 32 },
  heroDesc: { fontSize: 15, color: "rgba(255,255,255,0.85)", lineHeight: 22, marginBottom: 18 },
  metaRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  metaChip: { backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 999, paddingHorizontal: 12, paddingVertical: 6 },
  metaChipText: { fontSize: 13, color: "white", fontWeight: "600" },
  body: { padding: 20, gap: 14 },
  missingBox: { backgroundColor: "#FFF8E8", borderWidth: 1, borderColor: "#FFD", borderRadius: 14, padding: 14 },
  missingTitle: { fontSize: 13, fontWeight: "700", color: "#996600", marginBottom: 6 },
  missingItem: { fontSize: 13, color: "#664400", marginBottom: 3 },
  portionenRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  portionenLabel: { fontSize: 15, fontWeight: "700", color: COLORS.brandDark },
  portionenControls: { flexDirection: "row", alignItems: "center", gap: 16 },
  portionenBtn: { width: 36, height: 36, borderRadius: 18, borderWidth: 1.5, borderColor: COLORS.brand, alignItems: "center", justifyContent: "center" },
  portionenBtnActive: { backgroundColor: COLORS.brand },
  portionenBtnText: { fontSize: 20, fontWeight: "700", color: COLORS.brand, lineHeight: 24 },
  portionenNum: { fontSize: 20, fontWeight: "800", color: COLORS.brandDark, minWidth: 24, textAlign: "center" },
  tabs: { flexDirection: "row", backgroundColor: "#E8EDE5", borderRadius: 12, padding: 4, gap: 4 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 9, alignItems: "center" },
  tabActive: { backgroundColor: COLORS.brand },
  tabText: { fontSize: 14, fontWeight: "700", color: COLORS.textMuted },
  tabTextActive: { color: "white" },
  card: { backgroundColor: "white", borderRadius: 16, padding: 4, borderWidth: 1, borderColor: COLORS.border },
  row: { padding: 14, flexDirection: "row", alignItems: "center" },
  rowBorder: { borderBottomWidth: 1, borderBottomColor: "#F0EDE8" },
  rowText: { fontSize: 15, color: COLORS.text },
  schritt: { flexDirection: "row", gap: 14, backgroundColor: "white", borderRadius: 14, padding: 16, borderWidth: 1, borderColor: COLORS.border },
  schrittNum: { width: 28, height: 28, borderRadius: 14, backgroundColor: COLORS.brand, alignItems: "center", justifyContent: "center", flexShrink: 0 },
  schrittNumText: { fontSize: 13, fontWeight: "800", color: "white" },
  schrittText: { fontSize: 14, color: "#444", lineHeight: 22, flex: 1 },
});
