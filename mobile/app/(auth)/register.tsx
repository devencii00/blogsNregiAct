import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  Alert,
  Image,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { router } from "expo-router";
import * as ImagePicker from "expo-image-picker";

export default function Register() {
  const { register } = useAuth();
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password_confirmation, setPasswordConfirmation] = useState("");
  const [errors, setErrors] = useState<any>({});
  const [profile_image, setProfileImage] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert.alert("Permission required", "Permission to access the media library is required.");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0]);
      setErrors((e: any) => ({ ...e, profile_image: undefined }));
    }
  };

  const handleRegistration = async () => {
    const newErrors: any = {};

    if (!name) newErrors.name = ["Name is required"];
    if (!email) newErrors.email = ["Email is required"];
    if (!password) newErrors.password = ["Password is required"];
    if (password !== password_confirmation)
      newErrors.password_confirmation = ["Passwords do not match"];
    if (!profile_image?.uri)
      newErrors.profile_image = ["Profile image is required"];

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      await register({ name, email, password, password_confirmation, profile_image });
      setStatus("success");
      await new Promise((r) => setTimeout(r, 2500));
      router.replace("/login");
    } catch (e: any) {
      setStatus("idle");
      if (e.response?.status === 422) {
        setErrors(e.response.data.errors);
      } else {
        Alert.alert("Error", "Registration failed.");
      }
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scroll}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
           
          </View>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Join and connect with the world</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>

          {/* Avatar Picker */}
          <View style={styles.avatarSection}>
            <TouchableOpacity onPress={pickImage} style={styles.avatarWrapper} activeOpacity={0.8}>
              {profile_image ? (
                <Image source={{ uri: profile_image.uri }} style={styles.avatarImage} />
              ) : (
                <View style={styles.avatarPlaceholder}>
               
                  <Text style={styles.avatarPlaceholderText}>Upload Photo</Text>
                </View>
              )}
              <View style={styles.avatarBadge}>
                <Text style={styles.avatarBadgeText}>+</Text>
              </View>
            </TouchableOpacity>
            {errors.profile_image && (
              <Text style={styles.fieldError}>{errors.profile_image[0]}</Text>
            )}
          </View>

          {/* Name */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              value={name}
              onChangeText={(v) => { setName(v); setErrors((e: any) => ({ ...e, name: undefined })); }}
              onFocus={() => setFocusedField("name")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, focusedField === "name" && styles.inputFocused, errors.name && styles.inputError]}
              placeholder="Your full name"
              placeholderTextColor="#9cb8f5"
            />
            {errors.name && <Text style={styles.fieldError}>{errors.name[0]}</Text>}
          </View>

          {/* Email */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); setErrors((e: any) => ({ ...e, email: undefined })); }}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, focusedField === "email" && styles.inputFocused, errors.email && styles.inputError]}
              placeholder="you@example.com"
              placeholderTextColor="#9cb8f5"
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {errors.email && <Text style={styles.fieldError}>{errors.email[0]}</Text>}
          </View>

          {/* Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={(v) => { setPassword(v); setErrors((e: any) => ({ ...e, password: undefined })); }}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, focusedField === "password" && styles.inputFocused, errors.password && styles.inputError]}
              placeholder="••••••••"
              placeholderTextColor="#9cb8f5"
              secureTextEntry
            />
            {errors.password && <Text style={styles.fieldError}>{errors.password[0]}</Text>}
          </View>

          {/* Confirm Password */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              value={password_confirmation}
              onChangeText={(v) => { setPasswordConfirmation(v); setErrors((e: any) => ({ ...e, password_confirmation: undefined })); }}
              onFocus={() => setFocusedField("confirm")}
              onBlur={() => setFocusedField(null)}
              style={[styles.input, focusedField === "confirm" && styles.inputFocused, errors.password_confirmation && styles.inputError]}
              placeholder="••••••••"
              placeholderTextColor="#9cb8f5"
              secureTextEntry
            />
            {errors.password_confirmation && (
              <Text style={styles.fieldError}>{errors.password_confirmation[0]}</Text>
            )}
          </View>

          {/* Status messages */}
          {status === "success" && (
            <View style={styles.successBox}>
              <Text style={styles.successText}> Account created successfully!</Text>
            </View>
          )}

          {/* Submit Button */}
          <TouchableOpacity
            onPress={handleRegistration}
            disabled={status === "loading"}
            style={[styles.button, status === "loading" && styles.buttonDisabled]}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {status === "loading" ? "Creating account…" : "Create Account"}
            </Text>
          </TouchableOpacity>

    

          {/* Back to Login */}
          <Pressable
            onPress={() => router.navigate("/login")}
            style={({ pressed }) => [styles.loginLink, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.loginText}>
              Already have an account?{" "}
              <Text style={styles.loginHighlight}>Log in</Text>
            </Text>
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
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  // Header
  header: {
    alignItems: "center",
    marginBottom: 28,
  },
  logoCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#1877f2",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#1877f2",
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  logoText: {
    color: "#ffffff",
    fontSize: 34,
    fontWeight: "800",
    marginTop: -2,
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1877f2",
    letterSpacing: -0.5,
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

  // Avatar
  avatarSection: {
    alignItems: "center",
    marginBottom: 18,
  },
  avatarWrapper: {
    width: 100,
    height: 100,
    borderRadius: 50,
    position: "relative",
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: "#1877f2",
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#deeafd",
    borderWidth: 2,
    borderColor: "#bdd3f8",
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  avatarIcon: {
    fontSize: 24,
  },
  avatarPlaceholderText: {
    fontSize: 11,
    color: "#1877f2",
    fontWeight: "600",
    textAlign: "center",
    paddingHorizontal: 8,
  },
  avatarBadge: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "#1877f2",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#ffffff",
  },
  avatarBadgeText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    lineHeight: 20,
  },

  // Fields
  fieldGroup: {
    marginBottom: 14,
  },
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
  inputFocused: {
    borderColor: "#1877f2",
    backgroundColor: "#ffffff",
  },
  inputError: {
    borderColor: "#ef4444",
  },
  fieldError: {
    fontSize: 12,
    color: "#ef4444",
    marginTop: 5,
    textAlign: "center",
  },

  // Success
  successBox: {
    backgroundColor: "#f0fdf4",
    borderWidth: 1,
    borderColor: "#bbf7d0",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  successText: {
    fontSize: 13,
    color: "#16a34a",
    textAlign: "center",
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
  dividerText: {
    fontSize: 12,
    color: "#4b6cb7",
  },

  // Login link
  loginLink: {
    alignItems: "center",
  },
  loginText: {
    fontSize: 14,
    color: "#4b6cb7",
  },
  loginHighlight: {
    color: "#1877f2",
    fontWeight: "700",
  },
});