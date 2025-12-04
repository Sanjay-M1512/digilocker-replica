import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../api";
import { colors } from "../theme";

export default function LoginScreen() {
  const router = useRouter();
  const [phone, setPhone] = useState("");

  const sendOtp = async () => {
    if (!phone) {
      alert("Enter your mobile number");
      return;
    }

    try {
      await api.post("/login", { phone }); // ⭐ NO +91 AUTO PREFIX

      router.push({
        pathname: "/LoginOTP",
        params: { phone },
      });
    } catch (err: any) {
      alert(err.response?.data?.message || "User not registered");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="+91XXXXXXXXXX"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
        onChangeText={setPhone}
        autoCapitalize="none"
      />

      <TouchableOpacity style={styles.btn} onPress={sendOtp}>
        <Text style={styles.btnText}>Send OTP</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => router.push("/RegisterScreen")}
        style={{ marginTop: 20 }}
      >
        <Text style={{ textAlign: "center", color: colors.primary }}>
          Don't have an account? Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 25, paddingTop: 120 },
  title: { fontSize: 32, fontWeight: "800", color: colors.primary, marginBottom: 40 },
  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: colors.border,
    marginTop: 15,
    color: "#000",
  },
  btn: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 10,
    marginTop: 30,
  },
  btnText: { color: "#fff", textAlign: "center", fontSize: 16, fontWeight: "700" },
});
