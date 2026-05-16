import React from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, FlatList,
} from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { COLORS } from "@/constants";

export default function ResultsScreen() {
  const { data } = useLocalSearchParams<{ data: string }>();
  const results = data ? JSON.parse(data) : [];

  const matchColor = (score: number) => {
    if (score >= 1) return COLORS.brand;
    if (score >= 0.75) return "#7A9F6D";
    return "#B5C4A8";
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>← Zurück</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.headerTitle}>
            {results.length > 0 ? `${results.length} Rezepte 🎉` : "Keine Treffer 😅"}
          </Text>
          <Text style={styles.headerSub}>
            {results.length > 0 ? "Sortiert nach bestem Match" : "Andere Zutaten versuchen"}
          </Text>
        </View>
      </View>

      {results.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyEmoji}>🥺</Text>
          <Text style={styles.emptyTitle}>Kein passendes Rezept</Text>
          <Text style={styles.emptySub}>Füge Basis-Zutaten hinzu wie Zwiebel, Knoblauch oder Tomaten.</Text>
          <TouchableOpacity style={styles.emptyBtn} onPress={() => router.back()}>
            <Text style={styles.emptyBtnText}>Neue Suche</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(item) => String(item.id)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const matchPct = Math.round(item.score * 100);
            return (
              <TouchableOpacity
                style={styles.card}
                onPress={() => router.push({ pathname: "/rezept", params: { data: JSON.stringify(item) } })}
                activeOpacity={0.85}
              >
                <View style={styles.cardLeft}>
                  <Text style={styles.cardEmoji}>{item.emoji}</Text>
                </View>
                <View style={styles.cardBody}>
                  <View style={styles.cardTitleRow}>
                    <Text style={styles.cardTitle} numberOfLines={1}>{item.title}</Text>
                    <View style={[styles.katBadge, { backgroundColor: item.katColor }]}>
                      <Text style={styles.katBadgeText}>{item.kat}</Text>
                    </View>
                  </View>
                  <Text style={styles.cardDesc} numberOfLines={2}>{item.desc}</Text>
                  <View style={styles.metaRow}>
                    <Text style={styles.metaItem}>⏱ {item.time}</Text>
                    <Text style={styles.metaItem}>🔥 {item.kcal} kcal</Text>
                    {item.missing.length > 0 && (
                      <Text style={styles.metaMissing} numberOfLines={1}>
                        📋 Fehlt: {item.missing.slice(0, 2).join(", ")}{item.missing.length > 2 ? "…" : ""}
                      </Text>
                    )}
                  </View>
                </View>
                <View style={styles.matchWrap}>
                  <View style={[styles.matchCircle, { backgroundColor: matchColor(item.score) }]}>
                    <Text style={styles.matchPct}>{matchPct}%</Text>
                  </View>
                  <Text style={styles.matchLabel}>Match</Text>
                </View>
              </TouchableOpacity>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.sand },
  header: { flexDirection: "row", alignItems: "center", gap: 12, padding: 20, backgroundColor: COLORS.brand, paddingBottom: 16 },
  backBtn: { padding: 4 },
  backText: { color: "rgba(255,255,255,0.85)", fontSize: 15, fontWeight: "700" },
  headerTitle: { fontSize: 20, fontWeight: "800", color: "white" },
  headerSub: { fontSize: 13, color: "rgba(255,255,255,0.7)", marginTop: 2 },
  list: { padding: 16, gap: 10, paddingBottom: 40 },
  card: { backgroundColor: "white", borderRadius: 18, padding: 16, flexDirection: "row", alignItems: "center", gap: 12, borderWidth: 1, borderColor: COLORS.border, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8 },
  cardLeft: { width: 52, height: 52, borderRadius: 14, backgroundColor: COLORS.brandLight, alignItems: "center", justifyContent: "center" },
  cardEmoji: { fontSize: 28 },
  cardBody: { flex: 1, minWidth: 0 },
  cardTitleRow: { flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 4 },
  cardTitle: { fontSize: 15, fontWeight: "800", color: COLORS.text, flex: 1 },
  katBadge: { borderRadius: 999, paddingHorizontal: 8, paddingVertical: 3 },
  katBadgeText: { fontSize: 9, fontWeight: "700", color: "white", textTransform: "uppercase", letterSpacing: 0.5 },
  cardDesc: { fontSize: 13, color: COLORS.textMuted, lineHeight: 18, marginBottom: 8 },
  metaRow: { flexDirection: "row", gap: 12, flexWrap: "wrap" },
  metaItem: { fontSize: 12, color: COLORS.textMuted },
  metaMissing: { fontSize: 12, color: "#cc8800", flex: 1 },
  matchWrap: { alignItems: "center", width: 52 },
  matchCircle: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", marginBottom: 4 },
  matchPct: { fontSize: 13, fontWeight: "800", color: "white" },
  matchLabel: { fontSize: 10, color: COLORS.textMuted, textTransform: "uppercase", letterSpacing: 0.5 },
  emptyWrap: { flex: 1, alignItems: "center", justifyContent: "center", padding: 40 },
  emptyEmoji: { fontSize: 56, marginBottom: 16 },
  emptyTitle: { fontSize: 20, fontWeight: "800", color: COLORS.brandDark, marginBottom: 8 },
  emptySub: { fontSize: 15, color: COLORS.textMuted, textAlign: "center", lineHeight: 22, marginBottom: 28 },
  emptyBtn: { backgroundColor: COLORS.brand, borderRadius: 999, paddingHorizontal: 32, paddingVertical: 14 },
  emptyBtnText: { color: "white", fontSize: 16, fontWeight: "700" },
});
