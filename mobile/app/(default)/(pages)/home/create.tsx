import {
  View,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
  Image,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import axios from "@/api/axios";
import { router } from "expo-router";

export default function Create() {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState<any>(null);
  const [description, setDescription] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Permission to access the media library is required.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setImage(result.assets[0]);
    }
  };

  const handleCreateBlog = async () => {
    if (!title || !description) {
      Alert.alert("Missing fields", "Please fill in the title and description.");
      return;
    }

    setLoading(true);
    try {
      await axios.post(
        "/create/blog",
        { title, image: image?.file, description },
        { headers: { "Content-Type": "multipart/form-data" } },
      );
      router.navigate("/home");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Failed to create post.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Pressable
          onPress={() => router.navigate("/home")}
          style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.6 }]}
        >
          <Text style={styles.backBtnText}>← Back</Text>
        </Pressable>
        <Text style={styles.topBarTitle}>Create Post</Text>
        <View style={{ width: 60 }} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>

          </View>
          <Text style={styles.title}>What's on your mind?</Text>
          <Text style={styles.subtitle}>Share something with everyone</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>

          {/* Title */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Post Title</Text>
            <TextInput
              value={title}
              onChangeText={setTitle}
              onFocus={() => setFocusedField("title")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, focusedField === "title" && styles.inputFocused]}
              placeholder="Give your post a title…"
              placeholderTextColor="#9cb8f5"
            />
          </View>

          {/* Description */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              onFocus={() => setFocusedField("description")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, styles.inputMultiline, focusedField === "description" && styles.inputFocused]}
              placeholder="Write something…"
              placeholderTextColor="#9cb8f5"
              multiline
              numberOfLines={4}
              textAlignVertical="top"
            />
          </View>

          {/* Image Picker */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Photo</Text>
            <TouchableOpacity
              onPress={pickImage}
              style={styles.imagePicker}
              activeOpacity={0.8}
            >
              {image ? (
                <Image source={{ uri: image.uri }} style={styles.previewImage} resizeMode="cover" />
              ) : (
                <View style={styles.imagePlaceholder}>
          
                  <Text style={styles.imagePlaceholderText}>Tap to add a photo</Text>
                  <Text style={styles.imagePlaceholderSub}>JPG, PNG supported</Text>
                </View>
              )}
            </TouchableOpacity>
            {image && (
              <Pressable onPress={() => setImage(null)} style={({ pressed }) => [styles.removeImage, pressed && { opacity: 0.6 }]}>
                <Text style={styles.removeImageText}>✕  Remove photo</Text>
              </Pressable>
            )}
          </View>

          {/* Submit */}
          <TouchableOpacity
            onPress={handleCreateBlog}
            disabled={loading}
            style={[styles.button, loading && styles.buttonDisabled]}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {loading ? "Publishing…" : "Publish Blog Post "}
            </Text>
          </TouchableOpacity>

        
          {/* Back */}
          <Pressable
            onPress={() => router.navigate("/home")}
            style={({ pressed }) => [styles.backLink, pressed && { opacity: 0.6 }]}
          >
          
          </Pressable>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}






























































































































































































































































const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#e7f0fd",
  },


  topBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#bdd3f8",
    shadowColor: "#1877f2",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  backBtn: {
    width: 60,
  },
  backBtnText: {
    color: "#1877f2",
    fontWeight: "600",
    fontSize: 14,
  },
  topBarTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "700",
    color: "#1c2b4a",
    textAlign: "center",
  },

  // Scroll
  scroll: { flex: 1 },
  scrollContent: {
    paddingHorizontal: 24,
    paddingVertical: 28,
    paddingBottom: 40,
  },

  // Header
  header: {
    alignItems: "center",
    marginBottom: 24,
  },
  logoCircle: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1877f2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    shadowColor: "#1877f2",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  logoText: {
    color: "#ffffff",
    fontSize: 30,
    fontWeight: "800",
    marginTop: -2,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1877f2",
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 14,
    color: "#4b6cb7",
    marginTop: 4,
  },

  // Card
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 24,
    shadowColor: "#1877f2",
    shadowOpacity: 0.1,
    shadowRadius: 24,
    shadowOffset: { width: 0, height: 6 },
    elevation: 5,
    gap: 4,
  },

  // Fields
  fieldGroup: { marginBottom: 16 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1c2b4a",
    marginBottom: 6,
  },
  input: {
    height: 48,
    borderWidth: 1.5,
    borderColor: "#bdd3f8",
    borderRadius: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: "#1c2b4a",
    backgroundColor: "#f0f6ff",
  },
  inputMultiline: {
    height: 110,
    paddingTop: 12,
    paddingBottom: 12,
  },
  inputFocused: {
    borderColor: "#1877f2",
    backgroundColor: "#ffffff",
  },

  // Image Picker
  imagePicker: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 1.5,
    borderColor: "#bdd3f8",
    borderStyle: "dashed",
  },
  imagePlaceholder: {
    height: 140,
    backgroundColor: "#f0f6ff",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  imagePlaceholderIcon: { fontSize: 32 },
  imagePlaceholderText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1877f2",
  },
  imagePlaceholderSub: {
    fontSize: 12,
    color: "#4b6cb7",
  },
  previewImage: {
    width: "100%",
    height: 200,
  },
  removeImage: {
    alignSelf: "flex-end",
    marginTop: 6,
  },
  removeImageText: {
    fontSize: 12,
    color: "#ef4444",
    fontWeight: "600",
  },

  // Button
  button: {
    height: 50,
    backgroundColor: "#1877f2",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
    shadowColor: "#1877f2",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: "#90b8f8",
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

  // Divider
  divider: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 16,
    gap: 10,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "#bdd3f8",
  },
  dividerText: { fontSize: 12, color: "#4b6cb7" },

  // Back link
  backLink: { alignItems: "center" },
  backLinkText: { fontSize: 14, color: "#4b6cb7" },
  backLinkHighlight: { color: "#1877f2", fontWeight: "700" },
});