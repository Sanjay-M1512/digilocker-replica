import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { api } from "../../api";
import { colors } from "../../theme";
import BlueHeader from "../components/BlueHeader";
import * as Linking from "expo-linking";

export default function IssuedScreen() {
  const [docs, setDocs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [phone, setPhone] = useState("");

  useEffect(() => {
    loadDocuments();
  }, []);

  const loadDocuments = async () => {
    try {
      const savedPhone = await AsyncStorage.getItem("phone");

      if (!savedPhone) {
        setLoading(false);
        return;
      }

      setPhone(savedPhone);

      // 1️⃣ DigiLocker DB
      const myDb = await api.get(`/certificate/get/${savedPhone}`);
      const userDocs = myDb.data.certificates || [];

      // 2️⃣ Learner DB – Get Student
      const learnerStudent = await fetch(
        `https://learner-backend-v7ky.onrender.com/student/${savedPhone}`
      ).then((r) => r.json());

      const student = learnerStudent.student;

      if (!student) {
        setDocs(userDocs);
        return;
      }

      const learnerCertIds = student.certificateIds || [];
      const learnerCourseIds = student.courseIds || [];

      let merged = [];

      // 3️⃣ Fetch Learner Certificates + Course Names + Course Code
      for (let i = 0; i < learnerCertIds.length; i++) {
        const certId = learnerCertIds[i];

        // Certificate details
        const certRes = await fetch(
          `https://learner-backend-v7ky.onrender.com/certificate/details/${savedPhone}/${certId}`
        ).then((r) => r.json());

        const cert = certRes.certificate;
        if (!cert) continue;

        let courseName = "";
        let courseCode = "";

        // Fetch from courses collection (NOT certificate)
        if (learnerCourseIds[i]) {
          const courseRes = await fetch(
            `https://learner-backend-v7ky.onrender.com/course/name/${learnerCourseIds[i]}`
          ).then((r) => r.json());

          courseName = courseRes.courseName;
          courseCode = courseRes.courseCode; // ⭐ GET CODE FROM HERE
        }

        // print values
        console.log("📘 Course Name:", courseName);
        console.log("🔵 Course Code:", courseCode);

        merged.push({
          certificate_name: cert.certificateName,
          courseName,
          courseCode,
          uploaded_at: cert.updatedAt || cert.issuedAt || "",
          ipfs_url: cert.url || "",
          isLearner: true,
        });
      }


      // Final merge of DigiLocker + Learner DB
      setDocs([...userDocs, ...merged]);
    } catch (err) {
      console.log("❌ Error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <BlueHeader title="Issued Documents" subtitle="All your saved files" />

      <ScrollView style={styles.container}>
        {loading ? (
          <ActivityIndicator size="large" color={colors.primary} />
        ) : docs.length === 0 ? (
          <Text style={styles.noDocsText}>No documents found.</Text>
        ) : (
          docs.map((doc, index) => (
            <TouchableOpacity
              key={index}
              style={styles.docCard}
              onPress={() => doc.ipfs_url && Linking.openURL(doc.ipfs_url)}
            >
              <Ionicons
                name="document-text-outline"
                size={32}
                color={colors.primary}
              />

              <View style={{ marginLeft: 12, flex: 1 }}>
                {/* MAIN TITLE */}
                <Text style={styles.docTitle}>{doc.certificate_name}</Text>

                {/* ⭐ DIGILOCKER DOCUMENTS */}
                {!doc.isLearner && (
                  <Text style={styles.docType}>{doc.certificate_type}</Text>
                )}

                {/* ⭐ LEARNER DB DOCUMENTS (special format) */}
                {doc.isLearner && (
                  <>
                    <Text style={styles.courseNameText}>
                      {doc.courseName}
                    </Text>
                    <Text style={styles.courseCodeBlue}>
                      {doc.courseCode}
                    </Text>
                  </>
                )}

                {/* DATE */}
                <Text style={styles.dateText}>
                  Uploaded: {String(doc.uploaded_at).substring(0, 10)}
                </Text>
              </View>

              <Ionicons name="chevron-forward" size={22} color="#999" />
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 18,
    marginTop: -10,
  },

  noDocsText: {
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
    color: "#555",
  },

  docCard: {
    backgroundColor: "#fff",
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#eee",
  },

  // BLACK BOLD TITLE
  docTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#333",
  },

  // ORIGINAL DIGILOCKER BLUE TEXT
  docType: {
    fontSize: 13,
    color: colors.primary,
    marginTop: 2,
    fontWeight: "bold",
  },

  // ⭐ NEW — Learner DB COURSE NAME (black bold)
  courseNameText: {
    fontSize: 15,
    fontWeight: "700",
    color: "#333",
    marginTop: 2,
  },

  // ⭐ NEW — Learner DB COURSE CODE (blue)
  courseCodeBlue: {
    fontSize: 13,
    color: colors.primary,
    marginTop: 2,
    fontWeight: "600",
  },

  dateText: {
    fontSize: 12,
    color: "#777",
    marginTop: 4,
  },
});
