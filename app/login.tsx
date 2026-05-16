import React, { useState } from "react";
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, SafeAreaView, KeyboardAvoidingView,
  Platform, ScrollView, ActivityIndicator,
} from "react-native";
import { router } from "expo-router";
import { COLORS } from "@/constants";

export default function LoginScreen() {
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const login = () => {
    setLoading(true); setErr("");
    setTimeout(() => {
      if (email === "mitglied@stefan.at" && pw === "kochen2025") {
        router.replace("/home");
      } else {
        setErr("Falsche Zugangsdaten.\nDemo: mitglied@stefan.at / kochen2025");
      }
      setLoading(false);
    }, 800);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">

          {/* BACK */}
          <TouchableOpacity onPress={() => router.back()} style={styles.back}>
            <Text style={styles.backText}>← Zurück</Text>
          </TouchableOpacity>

          {/* LOGO */}
          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}><Text style={styles.logoEmoji}>👨‍🍳</Text></View>
            <Text style={styles.logoTitle}>Stefan's Küche</Text>
            <Text style={styles.logoSub}>Willkommen zurück</Text>
          </View>

          {/* FORM */}
          <View style={styles.form}>
            <Text style={styles.label}>E-Mail</Text>
            <TextInput
              value={email} onChangeText={setEmail}
              placeholder="deine@email.at" keyboardType="email-address"
              autoCapitalize="none" autoCorrect={false}
              style={[styles.input, email && styles.inputActive]}
            />

            <Text style={[styles.label, { marginTop: 14 }]}>Passwort</Text>
            <TextInput
              value={pw} onChangeText={setPw}
              placeholder="••••••••" secureTextEntry
              style={[styles.input, pw && styles.inputActive]}
            />

            {err ? <View style={styles.errBox}><Text style={styles.errText}>{err}</Text></View> : null}

            <TouchableOpacity
              style={[styles.btn, (!email || !pw) && styles.btnDisabled]}
              onPress={login} disabled={loading || !email || !pw}
              activeOpacity={0.85}
            >
              {loading
                ? <ActivityIndicator color="white" />
                : <Text style={styles.btnText}>Anmelden</Text>}
            </TouchableOpacity>
          </View>

          {/* REGISTER LINK */}
          <TouchableOpacity onPress={() => router.push("/register")} style={styles.switchWrap}>
            <Text style={styles.switchText}>Noch kein Konto? <Text style={styles.switchLink}>Registrieren →</Text></Text>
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
  logoWrap: { alignItems: "center", marginBottom: 36 },
  logoCircle: { width: 64, height: 64, borderRadius: 32, backgroundColor: COLORS.brand, alignItems: "center", justifyContent: "center", marginBottom: 12 },
  logoEmoji: { fontSize: 28 },
  logoTitle: { fontSize: 26, fontWeight: "800", color: COLORS.brandDark },
  logoSub: { fontSize: 15, color: COLORS.textMuted, marginTop: 4 },
  form: { backgroundColor: "white", borderRadius: 20, padding: 24, shadowColor: "#000", shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.08, shadowRadius: 16 },
  label: { fontSize: 11, fontWeight: "700", color: COLORS.brand, textTransform: "uppercase", letterSpacing: 1.5, marginBottom: 8 },
  input: { borderWidth: 1.5, borderColor: "#e0ddd8", borderRadius: 12, padding: 14, fontSize: 16, backgroundColor: "#fafaf8", color: COLORS.text },
  inputActive: { borderColor: COLORS.brand },
  errBox: { marginTop: 14, backgroundColor: COLORS.errorBg, borderWidth: 1, borderColor: "#fcc", borderRadius: 10, padding: 12 },
  errText: { color: COLORS.error, fontSize: 13, lineHeight: 19 },
  btn: { marginTop: 20, backgroundColor: COLORS.brand, borderRadius: 999, paddingVertical: 17, alignItems: "center" },
  btnDisabled: { backgroundColor: "#b0bfaa" },
  btnText: { color: "white", fontSize: 17, fontWeight: "800" },
  switchWrap: { marginTop: 24, alignItems: "center" },
  switchText: { fontSize: 15, color: COLORS.textMuted },
  switchLink: { color: COLORS.brand, fontWeight: "700" },
});
