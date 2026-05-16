import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView, TextInput,
} from "react-native";
import { router } from "expo-router";
import { COLORS, ZUTATEN_KATEGORIEN, findMatches } from "@/constants";

export default function HomeScreen() {
  const [selected, setSelected] = useState<string[]>([]);
  const [openKat, setOpenKat] = useState<string | null>("Gemüse & Salat");
  const [search, setSearch] = useState("");

  const toggle = (z: string) =>
    setSelected((prev) => prev.includes(z) ? prev.filter((x) => x !== z) : [...prev, z]);

  const findRezepte = () => {
    const results = findMatches(selected);
    router.push({ pathname: "/results", params: { data: JSON.stringify(results) } });
  };

  const filteredAll = search.length > 1
    ? ZUTATEN_KATEGORIEN.flatMap((k) => k.items.filter((i) => i.toLowerCase().includes(search.toLowerCase())))
    : null;

  return (
    <SafeAreaView style={styles.safe}>
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Was hast du? 🧑‍🍳</Text>
          <Text style={styles.headerSub}>Zutaten wählen → Rezept finden</Text>
        </View>
        <TouchableOpacity onPress={() => router.push("/login")} style={styles.profileBtn}>
          <Text style={styles.profileEmoji}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={{ paddingBottom: 120 }}>

        {/* SEARCH */}
        <View style={styles.searchWrap}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            value={search} onChangeText={setSearch}
            placeholder="Zutat suchen..."
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Text style={styles.clearBtn}>✕</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* SELECTED PILLS */}
        {selected.length > 0 && (
          <View style={styles.selectedSection}>
            <View style={styles.selectedHeader}>
              <Text style={styles.selectedTitle}>Ausgewählt ({selected.length})</Text>
              <TouchableOpacity onPress={() => setSelected([])}>
                <Text style={styles.clearAll}>Alle entfernen</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.pillsRow}>
              {selected.map((z) => (
                <TouchableOpacity key={z} onPress={() => toggle(z)} style={styles.selectedPill}>
                  <Text style={styles.selectedPillText}>{z} ×</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* SEARCH RESULTS */}
        {filteredAll && (
          <View style={styles.pillsRow}>
            {filteredAll.map((z) => {
              const isSel = selected.includes(z);
              return (
                <TouchableOpacity key={z} onPress={() => toggle(z)} style={[styles.pill, isSel && styles.pillSelected]}>
                  <Text style={[styles.pillText, isSel && styles.pillTextSelected]}>{isSel ? "✓ " : ""}{z}</Text>
                </TouchableOpacity>
              );
            })}
          </View>
        )}

        {/* KATEGORIEN */}
        {!filteredAll && ZUTATEN_KATEGORIEN.map((kat) => (
          <View key={kat.name} style={styles.katSection}>
            <TouchableOpacity
              onPress={() => setOpenKat(openKat === kat.name ? null : kat.name)}
              style={[styles.katHeader, openKat === kat.name && styles.katHeaderOpen]}
              activeOpacity={0.7}
            >
              <Text style={styles.katTitle}>{kat.emoji} {kat.name}</Text>
              <Text style={styles.katArrow}>{openKat === kat.name ? "▲" : "▼"}</Text>
            </TouchableOpacity>

            {openKat === kat.name && (
              <View style={styles.katBody}>
                <View style={styles.pillsRow}>
                  {kat.items.map((z) => {
                    const isSel = selected.includes(z);
                    return (
                      <TouchableOpacity key={z} onPress={() => toggle(z)} style={[styles.pill, isSel && styles.pillSelected]}>
                        <Text style={[styles.pillText, isSel && styles.pillTextSelected]}>{isSel ? "✓ " : ""}{z}</Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>
              </View>
            )}
          </View>
        ))}

      </ScrollView>

      {/* FIND BUTTON — FIXED BOTTOM */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.findBtn, selected.length < 2 && styles.findBtnDisabled]}
          onPress={findRezepte}
          disabled={selected.length < 2}
          activeOpacity={0.85}
        >
          <Text style={styles.findBtnText}>
            {selected.length < 2
              ? "Mind. 2 Zutaten wählen"
              : `🔍 Rezepte finden (${selected.length} Zutaten)`}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.sand },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", padding: 20, paddingBottom: 12, backgroundColor: COLORS.brand },
  headerTitle: { fontSize: 22, fontWeight: "800", color: "white" },
  headerSub: { fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 2 },
  profileBtn: { width: 40, height: 40, borderRadius: 20, backgroundColor: "rgba(255,255,255,0.2)", alignItems: "center", justifyContent: "center" },
  profileEmoji: { fontSize: 18 },
  scroll: { flex: 1, padding: 16 },
  searchWrap: { flexDirection: "row", alignItems: "center", backgroundColor: "white", borderRadius: 14, paddingHorizontal: 14, paddingVertical: 2, marginBottom: 16, borderWidth: 1.5, borderColor: COLORS.border },
  searchIcon: { fontSize: 16, marginRight: 8 },
  searchInput: { flex: 1, fontSize: 15, paddingVertical: 12, color: COLORS.text },
  clearBtn: { fontSize: 16, color: COLORS.textMuted, padding: 4 },
  selectedSection: { backgroundColor: "white", borderRadius: 16, padding: 14, marginBottom: 14, borderWidth: 1, borderColor: COLORS.border },
  selectedHeader: { flexDirection: "row", justifyContent: "space-between", marginBottom: 10 },
  selectedTitle: { fontSize: 12, fontWeight: "700", color: COLORS.brand, textTransform: "uppercase", letterSpacing: 1.5 },
  clearAll: { fontSize: 12, color: COLORS.textMuted },
  pillsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  selectedPill: { backgroundColor: COLORS.brand, borderRadius: 999, paddingHorizontal: 14, paddingVertical: 7 },
  selectedPillText: { color: "white", fontSize: 14, fontWeight: "700" },
  pill: { backgroundColor: "white", borderRadius: 999, paddingHorizontal: 14, paddingVertical: 8, borderWidth: 1.5, borderColor: COLORS.border },
  pillSelected: { backgroundColor: COLORS.brand, borderColor: COLORS.brand },
  pillText: { fontSize: 14, color: "#444" },
  pillTextSelected: { color: "white", fontWeight: "700" },
  katSection: { marginBottom: 8 },
  katHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", backgroundColor: "white", borderRadius: 14, padding: 16, borderWidth: 1.5, borderColor: COLORS.border },
  katHeaderOpen: { borderBottomLeftRadius: 0, borderBottomRightRadius: 0, borderColor: COLORS.brand, backgroundColor: "rgba(111,127,98,0.06)" },
  katTitle: { fontSize: 15, fontWeight: "700", color: COLORS.text },
  katArrow: { fontSize: 11, color: COLORS.brand },
  katBody: { backgroundColor: "rgba(111,127,98,0.04)", padding: 14, borderWidth: 1.5, borderTopWidth: 0, borderColor: COLORS.brand, borderBottomLeftRadius: 14, borderBottomRightRadius: 14 },
  bottomBar: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 16, paddingBottom: 32, backgroundColor: "rgba(247,246,240,0.96)", borderTopWidth: 1, borderTopColor: COLORS.border },
  findBtn: { backgroundColor: COLORS.brand, borderRadius: 999, paddingVertical: 18, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 12 },
  findBtnDisabled: { backgroundColor: "#b0bfaa" },
  findBtnText: { color: "white", fontSize: 17, fontWeight: "800" },
});
