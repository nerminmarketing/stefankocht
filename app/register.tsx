import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView,
  Platform, ScrollView,
} from "react-native";
import { router } from "expo-router";
import { COLORS } from "@/constants";

export default function RegisterScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");

  const next = () => {
    if (!name || !email || !pw) { setErr("Bitte alle Felder ausfüllen."); return; }
    if (pw.length < 6) { setErr("Passwort muss mindestens 6 Zeichen haben."); return; }
    if (!email.includes("@")) { setErr("Bitte gültige E-Mail eingeben."); return; }
    // Weiter zum Abo-Screen
    router.push("/abo");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>← Zurück</Text>
          </TouchableOpacity>

          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}><Text style={styles.logoEmoji}>👨‍🍳</Text></View>
            <Text style={styles.logoTitle}>Konto erstellen</Text>
            <Text style={styles.logoSub}>Schritt 1 von 2 — Deine Daten</Text>
          </View>

          {/* STEPS INDICATOR */}
          <View style={styles.stepsRow}>
            {["Daten", "Abo wählen"].map((step, i) => (
              <View key={step} style={styles.stepWrap}>
                <View style={[styles.stepCircle, i === 0 && styles.stepActive]}>
                  <Text style={[styles.stepNum, i === 0 && styles.stepNumActive]}>{i + 1}</Text>
                </View>
                <Text style={[styles.stepLabel, i === 0 && styles.stepLabelActive]}>{step}</Text>
              </View>
            ))}
            <View style={styles.stepLine} />
          </View>

          <View style={styles.form}>
            {[
              ["Name", "name", name, setName, "Max Mustermann", false, "words"],
              ["E-Mail", "email", email, setEmail, "max@email.at", false, "email-address"],
              ["Passwort", "password", pw, setPw, "Mind. 6 Zeichen", true, "default"],
            ].map(([label, key, val, setter, ph, secure, kbType]: any) => (
              <View key={key} style={{ marginBottom: 14 }}>
                <Text style={styles.label}>{label}</Text>
                <TextInput
                  value={val} onChangeText={setter}
                  placeholder={ph} secureTextEntry={secure}
                  keyboardType={kbType} autoCapitalize={secure || kbType === "email-address" ? "none" : "words"}
                  autoCorrect={false}
                  style={[styles.input, val && styles.inputActive]}
                />
              </View>
            ))}

            {err ? <View style={styles.errBox}><Text style={styles.errText}>{err}</Text></View> : null}

            <TouchableOpacity
              style={[styles.btn, (!name || !email || !pw) && styles.btnDisabled]}
              onPress={next} disabled={!name || !email || !pw}
              activeOpacity={0.85}
            >
              <Text style={styles.btnText}>Weiter zum Abo →</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={() => router.push("/login")} style={styles.switchWrap}>
            <Text style={styles.switchText}>Schon ein Konto? <Text style={styles.switchLink}>Anmelden →</Text></Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.sand },
  scroll: { flexGrow: 1, padding: 24 },
  back: { marginTop: 8, marginBottom: 24 },
  backText: { color: COLORS.brand, fontSize: 15, fontWeight: "700" },
  logoWrap: { alignItems: "center", marginBottom: 28 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.brand, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  logoEmoji: { fontSize: 28 },
  logoTitle: { fontSize: 24, fontWeight: "800", color: COLORS.brandDark },
  logoSub: { fontSize: 14, color: COLORS.textMuted, marginTop: 4 },
  stepsRow: { flexDirection: "row", justifyContent: "center", gap: 32, marginBottom: 28, position: "relative" },
  stepLine: { position: "absolute", top: 14, left: "30%", right: "30%", height: 2, backgroundColor: "#ddd", zIndex: 0 },
  stepWrap: { alignItems: "center", zIndex: 1 },
  stepCircle: { width: 28, height: 28, borderRadius: 14, backgroundColor: "#ddd", alignItems: "center", justifyContent: "center", marginBottom: 6 },
  stepActive: { backgroundColor: COLORS.brand },
  stepNum: { fontSize: 13, fontWeight: "800", color: "#999" },
  stepNumActive: { color: "white" },
  stepLabel: { fontSize: 12, color: COLORS.textMuted },
  stepLabelActive: { color: COLORS.brand, fontWeight: "700" },
  form: { backgroundColor: "white", borderRadius: 20, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16 },
  label: { fontSize: 11, fontWeight: "700", color: COLORS.brand, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 },
  input: { borderWidth: 1.5, borderColor: "#e0ddd8", borderRadius: 12, padding: 14, fontSize: 16, backgroundColor: "#fafaf8", color: COLORS.text },
  inputActive: { borderColor: COLORS.brand },
  errBox: { marginTop: 4, marginBottom: 8, backgroundColor: COLORS.errorBg, borderWidth: 1, borderColor: "#fcc", borderRadius: 10, padding: 12 },
  errText: { color: COLORS.error, fontSize: 13 },
  btn: { marginTop: 8, backgroundColor: COLORS.brand, borderRadius: 999, paddingVertical: 17, alignItems: "center" },
  btnDisabled: { backgroundColor: "#b0bfaa" },
  btnText: { color: "white", fontSize: 17, fontWeight: "800" },
  switchWrap: { marginTop: 24, alignItems: "center" },
  switchText: { fontSize: 15, color: COLORS.textMuted },
  switchLink: { color: COLORS.brand, fontWeight: "700" },
});
