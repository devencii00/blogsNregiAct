import { useAuth } from "@/contexts/auth-context";
import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { router } from "expo-router";

export default function Login() {
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const [errors, setErrors] = useState<{ email?: string[]; password?: string[] }>({});
  const [formError, setFormError] = useState("");

  const handleLogin = async () => {
    const newErrors: { email?: string[]; password?: string[] } = {};

    if (!email) newErrors.email = ["Email is required"];
    if (!password) newErrors.password = ["Password is required"];

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setFormError("");
    setLoading(true);

    try {
      await login({ email, password });
      router.replace("/(default)/(tabs)/home");
    } catch (error: any) {
      if (error.response?.status === 422 || error.response?.status === 401) {
        setFormError("Invalid email or password.");
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.root}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.container}>

        {/* Header */}
        <View style={styles.header}>
          <View>
            
          </View>
          <Text style={styles.title}>Log in to your Account</Text>
          <Text style={styles.subtitle}>Connect with bloggers and the world</Text>
        </View>

        {/* Card */}
        <View style={styles.card}>

          {/* Email Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={(v) => { setEmail(v); setErrors((e) => ({ ...e, email: undefined })); }}
              onFocus={() => setFocusedField("email")}
              onBlur={() => setFocusedField(null)}
              style={[
                styles.input,
                focusedField === "email" && styles.inputFocused,
                errors.email && styles.inputError,
              ]}
              placeholder="user@example.com"
              placeholderTextColor="#9ca3af"
              autoCapitalize="none"
              keyboardType="email-address"
            />
            {errors.email && (
              <Text style={styles.fieldError}>{errors.email[0]}</Text>
            )}
          </View>

          {/* Password Field */}
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={(v) => { setPassword(v); setErrors((e) => ({ ...e, password: undefined })); }}
              onFocus={() => setFocusedField("password")}
              onBlur={() => setFocusedField(null)}
              style={[
                styles.input,
                focusedField === "password" && styles.inputFocused,
                errors.password && styles.inputError,
              ]}
              placeholder="••••••••"
              placeholderTextColor="#9ca3af"
              secureTextEntry
            />
            {errors.password && (
              <Text style={styles.fieldError}>{errors.password[0]}</Text>
            )}
          </View>

          {/* Global Error */}
          {formError !== "" && (
            <View style={styles.formErrorBox}>
              <Text style={styles.formErrorText}>{formError}</Text>
            </View>
          )}

          {/* Login Button */}
          <TouchableOpacity
            onPress={handleLogin}
            disabled={loading}
            style={[styles.button, loading && styles.buttonDisabled]}
            activeOpacity={0.85}
          >
            <Text style={styles.buttonText}>
              {loading ? "Signing in…" : "Sign in"}
            </Text>
          </TouchableOpacity>


          <Pressable
            onPress={() => router.navigate({ pathname: "/register" })}
            style={({ pressed }) => [styles.registerLink, pressed && { opacity: 0.6 }]}
          >
            <Text style={styles.registerText}>
              Don't have an account?{" "}
              <Text style={styles.registerHighlight}>Create one</Text>
            </Text>
          </Pressable>

        </View>
      </View>
    </KeyboardAvoidingView>
  );
}























































































































































































































const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#e7f0fd",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    paddingBottom: 32,
  },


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
  },

 
  formErrorBox: {
    backgroundColor: "#fef2f2",
    borderWidth: 1,
    borderColor: "#fecaca",
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  formErrorText: {
    fontSize: 13,
    color: "#dc2626",
    textAlign: "center",
  },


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

 
  registerLink: {
    alignItems: "center",
  },
  registerText: {
    fontSize: 14,
    color: "#4b6cb7",
  },
  registerHighlight: {
    color: "#1877f2",
    fontWeight: "700",
  },
});