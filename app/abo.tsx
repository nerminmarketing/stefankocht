import React, { useState } from "react";
import {
  View, Text, TouchableOpacity, StyleSheet,
  SafeAreaView, ScrollView,
} from "react-native";
import { router } from "expo-router";
import { COLORS, ABO_OPTIONEN } from "@/constants";

export default function AboScreen() {
  const [selected, setSelected] = useState("jaehrlich");

  const weiter = () => {
    // Hier später: Stripe Checkout mit selected plan
    // Für Demo: direkt zu Home
    router.replace("/home");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>

        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Text style={styles.backText}>← Zurück</Text>
        </TouchableOpacity>

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.title}>Abo wählen</Text>
          <Text style={styles.sub}>Schritt 2 von 2 — Wähle deinen Plan</Text>
        </View>

        {/* STEPS */}
        <View style={styles.stepsRow}>
          {["Daten", "Abo wählen"].map((step, i) => (
            <View key={step} style={styles.stepWrap}>
              <View style={[styles.stepCircle, styles.stepDone, i === 1 && styles.stepActive]}>
                <Text style={styles.stepNum}>{i === 0 ? "✓" : "2"}</Text>
              </View>
              <Text style={[styles.stepLabel, i === 1 && styles.stepLabelActive]}>{step}</Text>
            </View>
          ))}
          <View style={styles.stepLine} />
        </View>

        {/* ABO CARDS */}
        <View style={styles.cards}>
          {ABO_OPTIONEN.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <TouchableOpacity
                key={opt.id}
                onPress={() => setSelected(opt.id)}
                activeOpacity={0.85}
                style={[styles.card, isSelected && styles.cardSelected, opt.highlighted && styles.cardHighlighted]}
              >
                {opt.badge && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{opt.badge}</Text>
                  </View>
                )}
                {opt.highlighted && (
                  <View style={styles.empfohlenBadge}>
                    <Text style={styles.empfohlenText}>⭐ Empfohlen</Text>
                  </View>
                )}

                <View style={styles.cardTop}>
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && <View style={styles.radioDot} />}
                  </View>
                  <Text style={[styles.cardLabel, opt.highlighted && styles.cardLabelWhite]}>{opt.label}</Text>
                </View>

                <Text style={[styles.cardPreis, opt.highlighted && styles.cardPreisWhite]}>{opt.preis}</Text>
                <Text style={[styles.cardSub, opt.highlighted && styles.cardSubWhite]}>{opt.sub}</Text>
                <Text style={[styles.cardDetail, opt.highlighted && styles.cardDetailWhite]}>{opt.detail}</Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* INCLUDED */}
        <View style={styles.included}>
          <Text style={styles.includedTitle}>In beiden Plänen inklusive:</Text>
          {[
            "30+ neue Rezepte jeden Monat",
            "Zutaten-Finder — Rezept aus dem Kühlschrank",
            "Alle Kategorien (Vegan, High-Protein, Asiatisch…)",
            "Schritt-für-Schritt Anleitungen",
            "Jederzeit kündbar",
          ].map((item) => (
            <View key={item} style={styles.includedRow}>
              <Text style={styles.checkmark}>✓</Text>
              <Text style={styles.includedItem}>{item}</Text>
            </View>
          ))}
        </View>

        {/* CTA */}
        <TouchableOpacity style={styles.btn} onPress={weiter} activeOpacity={0.85}>
          <Text style={styles.btnText}>
            Weiter zu Stripe →
          </Text>
        </TouchableOpacity>

        <Text style={styles.trust}>
          🔒 Sichere Zahlung via Stripe · Jederzeit kündbar
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.sand },
  scroll: { padding: 24, paddingBottom: 40 },
  back: { marginTop: 8, marginBottom: 20 },
  backText: { color: COLORS.brand, fontSize: 15, fontWeight: "700" },
  header: { marginBottom: 24 },
  title: { fontSize: 28, fontWeight: "800", color: COLORS.brandDark },
  sub: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  stepsRow: { flexDirection: "row", justifyContent: "center", gap: 32, marginBottom: 28, position: "relative" },
  stepLine: { position: "absolute", top: 14, left: "30%", right: "30%", height: 2, backgroundColor: COLORS.brand, zIndex: 0 },
  stepWrap: { alignItems: "center", zIndex: 1 },
  stepCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#ddd", alignItems: "center", justifyContent: "center", marginBottom: 6 },
  stepDone: { backgroundColor: COLORS.brand },
  stepActive: { backgroundColor: COLORS.brand },
  stepNum: { fontSize: 12, fontWeight: "800", color: "white" },
  stepLabel: { fontSize: 12, color: COLORS.textMuted },
  stepLabelActive: { color: COLORS.brand, fontWeight: "700" },
  cards: { gap: 14, marginBottom: 24 },
  card: {
    backgroundColor: "white", borderRadius: 20, padding: 22,
    borderWidth: 2, borderColor: COLORS.border,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 8,
    position: "relative",
  },
  cardSelected: { borderColor: COLORS.brand },
  cardHighlighted: { backgroundColor: COLORS.brand, borderColor: COLORS.brand },
  badge: {
    position: "absolute", top: -12, right: 16,
    backgroundColor: COLORS.gold, borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 4,
  },
  badgeText: { fontSize: 12, fontWeight: "800", color: "#3a2a00" },
  empfohlenBadge: {
    position: "absolute", top: -12, left: 16,
    backgroundColor: "white", borderRadius: 999,
    paddingHorizontal: 12, paddingVertical: 4,
    borderWidth: 1, borderColor: "rgba(255,255,255,0.5)",
  },
  empfohlenText: { fontSize: 11, fontWeight: "700", color: COLORS.brand },
  cardTop: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 12 },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: "#ccc", alignItems: "center", justifyContent: "center" },
  radioSelected: { borderColor: COLORS.brand },
  radioDot: { width: 10, height: 10, borderRadius: 5, backgroundColor: COLORS.brand },
  cardLabel: { fontSize: 16, fontWeight: "700", color: COLORS.text },
  cardLabelWhite: { color: "rgba(255,255,255,0.85)" },
  cardPreis: { fontSize: 38, fontWeight: "800", color: COLORS.brandDark, letterSpacing: -1 },
  cardPreisWhite: { color: "white" },
  cardSub: { fontSize: 14, color: COLORS.textMuted, marginTop: 2 },
  cardSubWhite: { color: "rgba(255,255,255,0.75)" },
  cardDetail: { fontSize: 13, color: COLORS.brand, fontWeight: "600", marginTop: 4 },
  cardDetailWhite: { color: "rgba(255,255,255,0.85)" },
  included: { backgroundColor: "white", borderRadius: 18, padding: 20, marginBottom: 20, borderWidth: 1, borderColor: COLORS.border },
  includedTitle: { fontSize: 14, fontWeight: "700", color: COLORS.brandDark, marginBottom: 12 },
  includedRow: { flexDirection: "row", gap: 10, marginBottom: 9 },
  checkmark: { fontSize: 14, color: COLORS.brand, fontWeight: "800" },
  includedItem: { fontSize: 14, color: "#444", flex: 1, lineHeight: 20 },
  btn: { backgroundColor: COLORS.brand, borderRadius: 999, paddingVertical: 18, alignItems: "center", shadowColor: "#000", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.2, shadowRadius: 12 },
  btnText: { color: "white", fontSize: 18, fontWeight: "800" },
  trust: { textAlign: "center", marginTop: 14, fontSize: 13, color: COLORS.textMuted },
});
