import { View, Text, TouchableOpacity } from "react-native";
import { Link } from "expo-router";
import { colors } from "../theme";

export default function Index() {
  return (
    <View style={{ flex: 1, justifyContent: "center", padding: 30 }}>
      <Text style={{ fontSize: 32, fontWeight: "800", color: colors.primary }}>
        DigiLocker Blue
      </Text>

      <Link href="/RegisterScreen" asChild>
        <TouchableOpacity style={{ backgroundColor: colors.primary, padding: 18, borderRadius: 10, marginTop: 40 }}>
          <Text style={{ color: "white", textAlign: "center", fontSize: 17 }}>Register</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/LoginScreen" asChild>
        <TouchableOpacity style={{ padding: 18, borderRadius: 10, marginTop: 15, borderWidth: 1, borderColor: colors.primary }}>
          <Text style={{ color: colors.primary, textAlign: "center", fontSize: 17 }}>Login</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}
