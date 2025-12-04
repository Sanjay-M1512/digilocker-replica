import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { api } from "../api";
import { colors } from "../theme";

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const sendOtp = async () => {
    if (!name || !phone) {
      alert("Enter all fields");
      return;
    }

    const finalPhone = "+91 " + phone.trim();  // ⭐ AUTO ADD +91

    try {
      await api.post("/register", { name, phone: finalPhone });

      router.push({
        pathname: "/RegisterOTP",
        params: { name, phone: finalPhone },
      });
    } catch (err: any) {
      alert(err.response?.data?.message || "Error sending OTP");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Account</Text>

      <TextInput
        style={styles.input}
        placeholder="Full Name"
        placeholderTextColor="#999"
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Mobile Number"
        placeholderTextColor="#999"
        keyboardType="phone-pad"
        onChangeText={setPhone}
      />

      <TouchableOpacity style={styles.btn} onPress={sendOtp}>
        <Text style={styles.btnText}>Send OTP</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.push("/LoginScreen")} style={{ marginTop: 20 }}>
        <Text style={{ textAlign: "center", color: colors.primary }}>
          Already have an account? Login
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
    marginTop: 15,
    fontSize: 16,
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
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "700",
    fontSize: 16,
  },
});
