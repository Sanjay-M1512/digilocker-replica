import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { api } from "../api";
import { colors } from "../theme";

export default function RegisterOTP() {
  const router = useRouter();
  const { phone } = useLocalSearchParams();
  const [otp, setOtp] = useState("");

  const verifyOtp = async () => {
    try {
      await api.post("/register/verify-otp", {
        phone: String(phone), // already prefixed with +91
        otp,
      });

      alert("Registration completed!");
      router.replace("/LoginScreen");

    } catch (err) {
      alert("Invalid OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verify OTP</Text>
      <Text style={styles.subtitle}>OTP sent to {phone}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter OTP"
        placeholderTextColor="#999"
        onChangeText={setOtp}
        keyboardType="number-pad"
      />

      <TouchableOpacity style={styles.btn} onPress={verifyOtp}>
        <Text style={styles.btnText}>Verify</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center", color: colors.primary }}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25, paddingTop: 120 },
  title: { fontSize: 32, fontWeight: "800", color: colors.primary },
  subtitle: { marginTop: 10, fontSize: 16 },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginTop: 30,
    borderWidth: 1,
    borderColor: colors.border,
    color: "#000",
  },
  btn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
  },
  btnText: { color: "#fff", textAlign: "center", fontSize: 17, fontWeight: "700" },
});
