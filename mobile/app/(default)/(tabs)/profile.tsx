import { View, Text, TouchableOpacity, Image, StyleSheet, ScrollView, Pressable } from "react-native";
import React from "react";
import { useAuth } from "@/contexts/auth-context";

export default function Profile() {
  const { logout, user } = useAuth();

  const [showLogoutModal, setShowLogoutModal] = React.useState(false);
  const [loggingOut, setLoggingOut] = React.useState(false);

  const initials = user?.name
    ? user.name.split(" ").map((n: string) => n[0]).join("").toUpperCase()
    : "?";

  const confirmLogout = () => {
    setLoggingOut(true);

    setTimeout(async () => {
      await logout();
      setLoggingOut(false);
      setShowLogoutModal(false);
    }, 2500);
  };

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

      {/* Top Bar */}
      <View style={styles.topBar}>
        <Text style={styles.topBarTitle}>Profile</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Avatar */}
      <View style={styles.coverSection}>
        <View style={styles.coverBanner} />
        <View style={styles.avatarWrapper}>
          {user?.profile_image ? (
            <Image
              source={{ uri: `http://127.0.0.1:8000/storage/${user.profile_image}` }}
              style={styles.avatarImage}
            />
          ) : (
            <View style={styles.avatarFallback}>
              <Text style={styles.avatarInitials}>{initials}</Text>
            </View>
          )}
        </View>
      </View>

      {/* Info */}
      <View style={styles.infoSection}>
        <Text style={styles.userName}>{user?.name ?? "Unknown User"}</Text>
        <Text style={styles.userEmail}>{user?.email ?? ""}</Text>
      </View>

      {/* Card */}
      <View style={styles.card}>
        <Text style={styles.cardHeading}>Account Info</Text>

        <Text style={styles.detailLabel}>Full Name</Text>
        <Text style={styles.detailValue}>{user?.name ?? "—"}</Text>

        <View style={styles.separator} />

        <Text style={styles.detailLabel}>Email Address</Text>
        <Text style={styles.detailValue}>{user?.email ?? "—"}</Text>
      </View>

      {/* Logout Button */}
      <TouchableOpacity
        onPress={() => setShowLogoutModal(true)}
        style={styles.logoutBtn}
        activeOpacity={0.85}
      >
        <Text style={styles.logoutBtnText}>Log Out</Text>
      </TouchableOpacity>

   
      {showLogoutModal && (
        <View style={styles.overlay}>
          <View style={styles.modal}>

            <Text style={styles.modalTitle}>Confirm Logout</Text>

            <Text style={styles.modalText}>
              Are you sure you want to log out?
            </Text>

            <View style={styles.modalButtons}>

              <Pressable
                onPress={() => setShowLogoutModal(false)}
                style={[styles.modalBtn, { backgroundColor: "#e5e7eb" }]}
                disabled={loggingOut}
              >
                <Text style={{ color: "#111", fontWeight: "600" }}>
                  Cancel
                </Text>
              </Pressable>

              <Pressable
                onPress={confirmLogout}
                style={[styles.modalBtn, { backgroundColor: "#ef4444" }]}
                disabled={loggingOut}
              >
                <Text style={{ color: "#fff", fontWeight: "700" }}>
                  {loggingOut ? "Logging out..." : "Log Out"}
                </Text>
              </Pressable>

            </View>

          </View>
        </View>
      )}


    </ScrollView>
  );
}




































































































































































































































































































































const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#e7f0fd",
  },
  scrollContent: {
    paddingBottom: 40,
  },

  // Top Bar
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
  topBarLogo: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1877f2",
    marginRight: 8,
  },
  topBarTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: "#1c2b4a",
  },

  // Cover + Avatar
  coverSection: {
    alignItems: "center",
    marginBottom: 0,
  },
  coverBanner: {
    width: "100%",
    height: 130,
    backgroundColor: "#e7f0fd",
    opacity: 0.85,
  },
  avatarWrapper: {
    marginTop: -52,
    borderRadius: 54,
    borderWidth: 4,
    borderColor: "#e7f0fd",
    shadowColor: "#1877f2",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  avatarImage: {
    width: 104,
    height: 104,
    borderRadius: 52,
  },
  avatarFallback: {
    width: 104,
    height: 104,
    borderRadius: 52,
    backgroundColor: "#1877f2",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitials: {
    color: "#ffffff",
    fontSize: 36,
    fontWeight: "800",
  },

  // Info
  infoSection: {
    alignItems: "center",
    marginTop: 14,
    marginBottom: 20,
    paddingHorizontal: 24,
  },
  userName: {
    fontSize: 22,
    fontWeight: "800",
    color: "#1c2b4a",
    letterSpacing: -0.4,
  },
  userEmail: {
    fontSize: 14,
    color: "#4b6cb7",
    marginTop: 4,
  },

  // Card
  card: {
    backgroundColor: "#ffffff",
    marginHorizontal: 20,
    borderRadius: 18,
    padding: 20,
    shadowColor: "#1877f2",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
    marginBottom: 20,
  },
  cardHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: "#1877f2",
    textTransform: "uppercase",
    letterSpacing: 0.8,
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingVertical: 4,
  },
  detailIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#e7f0fd",
    alignItems: "center",
    justifyContent: "center",
  },
  detailIconText: {
    fontSize: 18,
  },
  detailLabel: {
    fontSize: 12,
    color: "#4b6cb7",
    fontWeight: "600",
  },
  detailValue: {
    fontSize: 15,
    color: "#1c2b4a",
    fontWeight: "600",
    marginTop: 1,
  },
  separator: {
    height: 1,
    backgroundColor: "#e7f0fd",
    marginVertical: 12,
  },

  // Logout
  logoutBtn: {
    marginHorizontal: 20,
    height: 50,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#ef4444",
    shadowColor: "#ef4444",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  logoutBtnText: {
    color: "#ef4444",
    fontSize: 15,
    fontWeight: "700",
    letterSpacing: 0.2,
  },

overlay: {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,

  width: "100%",
  height: "100%",

  backgroundColor: "rgba(243, 239, 239, 0.5)",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
},

modal: {
  width: "85%",
  backgroundColor: "#fff",
  borderRadius: 16,
  padding: 20,
},

modalTitle: {
  fontSize: 18,
  fontWeight: "800",
  marginBottom: 10,
},

modalText: {
  fontSize: 14,
  color: "#444",
  marginBottom: 20,
},

modalButtons: {
  flexDirection: "row",
  gap: 10,
},

modalBtn: {
  flex: 1,
  paddingVertical: 12,
  alignItems: "center",
  borderRadius: 10,
},
});

