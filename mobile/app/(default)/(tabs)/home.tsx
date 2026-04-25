import { View, Text, Image, ScrollView, Pressable, StyleSheet, TouchableOpacity } from "react-native";
import { useAuth } from "@/contexts/auth-context";
import React, { useCallback, useState } from "react";
import { router, useFocusEffect } from "expo-router";
import axios from "@/api/axios";

type BlogProps = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export default function Home() {
  const [blogs, setBlogs] = useState<BlogProps[]>([]);

  const getBlogs = async () => {
    try {
      const response = await axios.get("http://127.0.0.1:8000/api/fetchBlogs");
      setBlogs(response.data);
    } catch (error) {
      console.log("Error fetching blogs:", error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      getBlogs();
    }, [])
  );

  return (
    <View style={styles.root}>
      {/* Top Bar */}
      <View style={styles.topBar}>
  
        <Text style={styles.topBarTitle}>Feed</Text>
        <TouchableOpacity
          onPress={() => router.navigate("/(default)/(pages)/home/create")}
          style={styles.createBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.createBtnText}>+ Create Blog Post</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {blogs.length === 0 ? (
          <View style={styles.emptyState}>
     
            <Text style={styles.emptyTitle}>No posts yet</Text>
            <Text style={styles.emptySubtitle}>Be the first to share something!</Text>
            <TouchableOpacity
              onPress={() => router.navigate("/(default)/(pages)/home/create")}
              style={styles.emptyBtn}
              activeOpacity={0.85}
            >
              <Text style={styles.emptyBtnText}>Create a Blog Post</Text>
            </TouchableOpacity>
          </View>
        ) : (
          blogs.map((blog) => (
            <View key={blog.id} style={styles.card}>
              {/* Card Header */}
              <View style={styles.cardHeader}>
                <View style={styles.avatarCircle}>
                  <Text style={styles.avatarText}>
                    {blog.title.charAt(0).toUpperCase()}
                  </Text>
                </View>
                <View>
                  <Text style={styles.cardAuthor}>User</Text>
                  <Text style={styles.cardMeta}>Just now · </Text>
                </View>
              </View>

              {/* Title */}
              <Text style={styles.cardTitle}>{blog.title}</Text>

              {/* Description */}
              <Text style={styles.cardDescription}>{blog.description}</Text>

              {/* Image */}
              <Image
                style={styles.cardImage}
                source={{ uri: `http://127.0.0.1:8000/storage/${blog.image}` }}
                resizeMode="cover"
              />

            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#e7f0fd",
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
  createBtn: {
    backgroundColor: "#1877f2",
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    shadowColor: "#1877f2",
    shadowOpacity: 0.35,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  createBtnText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 13,
  },

  // Scroll
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 12,
    gap: 10,
    paddingBottom: 32,
  },

  // Empty State
  emptyState: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 80,
    paddingHorizontal: 40,
    gap: 8,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1c2b4a",
  },
  emptySubtitle: {
    fontSize: 14,
    color: "#4b6cb7",
    textAlign: "center",
  },
  emptyBtn: {
    marginTop: 16,
    backgroundColor: "#1877f2",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20,
    shadowColor: "#1877f2",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
  },
  emptyBtnText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },

  // Card
  card: {
    backgroundColor: "#ffffff",
    marginHorizontal: 0,
    shadowColor: "#1877f2",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingTop: 14,
    paddingBottom: 8,
  },
  avatarCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: "#1877f2",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 18,
  },
  cardAuthor: {
    fontWeight: "700",
    fontSize: 14,
    color: "#1c2b4a",
  },
  cardMeta: {
    fontSize: 12,
    color: "#4b6cb7",
    marginTop: 1,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#1c2b4a",
    paddingHorizontal: 14,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: "#3d4f6e",
    paddingHorizontal: 14,
    marginBottom: 10,
    lineHeight: 20,
  },
  cardImage: {
    width: "100%",
    height: 220,
  },

  // Reactions
  reactionsBar: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#e7f0fd",
  },
  reactionIcons: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  reactionEmoji: {
    fontSize: 16,
  },
  reactionCount: {
    fontSize: 12,
    color: "#4b6cb7",
    marginLeft: 4,
  },

  // Action bar
  actionBar: {
    flexDirection: "row",
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  actionBtn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 8,
  },
  actionBtnPressed: {
    backgroundColor: "#e7f0fd",
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#4b6cb7",
  },
});