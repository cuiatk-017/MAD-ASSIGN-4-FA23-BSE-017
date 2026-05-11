import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { Ionicons } from "@expo/vector-icons";

const Tab = createBottomTabNavigator();
const SCREEN_WIDTH = Dimensions.get("window").width;

const stories = [
  { id: 1, name: "Your Story", avatar: "https://i.pravatar.cc/100?img=1" },
  { id: 2, name: "emma_w",    avatar: "https://i.pravatar.cc/100?img=5"  },
  { id: 3, name: "alex.m",   avatar: "https://i.pravatar.cc/100?img=8"  },
  { id: 4, name: "sara_k",   avatar: "https://i.pravatar.cc/100?img=9"  },
  { id: 5, name: "james_r",  avatar: "https://i.pravatar.cc/100?img=12" },
];

const posts = [
  {
    id: 1,
    username: "john_doe",
    avatar: "https://i.pravatar.cc/100?img=3",
    location: "Santorini, Greece",
    image: "https://picsum.photos/800/800?random=10",
    caption: "Golden hour never gets old 🌅",
    likes: 1284,
    comments: 47,
    timeAgo: "2h",
  },
  {
    id: 2,
    username: "sarah_creates",
    avatar: "https://i.pravatar.cc/100?img=5",
    location: "Paris, France",
    image: "https://picsum.photos/800/800?random=20",
    caption: "Coffee and croissants ☕🥐",
    likes: 3892,
    comments: 134,
    timeAgo: "4h",
  },
  {
    id: 3,
    username: "alex.travels",
    avatar: "https://i.pravatar.cc/100?img=8",
    location: "Bali, Indonesia",
    image: "https://picsum.photos/800/800?random=30",
    caption: "Paradise found 🌴",
    likes: 7621,
    comments: 289,
    timeAgo: "6h",
  },
];

const searchImages = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  uri: `https://picsum.photos/300/300?random=${i + 50}`,
}));

const reels = [
  { id: 1, user: "marco_v",    avatar: "https://i.pravatar.cc/100?img=10", image: "https://picsum.photos/400/700?random=201", caption: "🔥 Living my best life", likes: "12.4K" },
  { id: 2, user: "nina_art",   avatar: "https://i.pravatar.cc/100?img=22", image: "https://picsum.photos/400/700?random=202", caption: "✨ Golden moments",      likes: "8.9K"  },
  { id: 3, user: "kai.photo",  avatar: "https://i.pravatar.cc/100?img=31", image: "https://picsum.photos/400/700?random=203", caption: "🎶 Vibing",              likes: "34.1K" },
];


function HomeScreen() {
  const [likedPosts, setLikedPosts] = useState([]);

  function toggleLike(postId) {
    if (likedPosts.includes(postId)) {
      setLikedPosts(likedPosts.filter((id) => id !== postId));
    } else {
      setLikedPosts([...likedPosts, postId]);
    }
  }

  return (
    <ScrollView style={styles.screen}>
      {/* top nav */}
      <View style={styles.navbar}>
        <Text style={styles.logo}>Instagram</Text>
        <View style={{ flexDirection: "row", gap: 16 }}>
          <Ionicons name="heart-outline" size={24} color="black" />
          <Ionicons name="chatbubble-outline" size={24} color="black" />
        </View>
      </View>

      {/* stories row */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesRow}>
        {stories.map((s) => (
          <View key={s.id} style={styles.storyItem}>
            <View style={styles.storyRing}>
              <Image source={{ uri: s.avatar }} style={styles.storyAvatar} />
            </View>
            <Text style={styles.storyName} numberOfLines={1}>{s.name}</Text>
          </View>
        ))}
      </ScrollView>

      <View style={styles.divider} />

      {/* posts */}
      {posts.map((post) => {
        const isLiked = likedPosts.includes(post.id);
        return (
          <View key={post.id} style={styles.post}>
            {/* post header */}
            <View style={styles.postHeader}>
              <Image source={{ uri: post.avatar }} style={styles.postAvatar} />
              <View>
                <Text style={styles.postUsername}>{post.username}</Text>
                <Text style={styles.postLocation}>{post.location}</Text>
              </View>
            </View>

            {/* post image */}
            <Image
              source={{ uri: post.image }}
              style={styles.postImage}
            />

            {/* action buttons */}
            <View style={styles.postActions}>
              <View style={{ flexDirection: "row", gap: 14 }}>
                <TouchableOpacity onPress={() => toggleLike(post.id)}>
                  <Ionicons
                    name={isLiked ? "heart" : "heart-outline"}
                    size={26}
                    color={isLiked ? "#ed4956" : "black"}
                  />
                </TouchableOpacity>
                <Ionicons name="chatbubble-outline" size={26} color="black" />
                <Ionicons name="paper-plane-outline" size={26} color="black" />
              </View>
              <Ionicons name="bookmark-outline" size={26} color="black" />
            </View>

            {/* likes + caption */}
            <View style={styles.postMeta}>
              <Text style={styles.likesText}>
                {isLiked ? post.likes + 1 : post.likes} likes
              </Text>
              <Text style={styles.captionText}>
                <Text style={{ fontWeight: "700" }}>{post.username} </Text>
                {post.caption}
              </Text>
              <Text style={styles.timeText}>{post.timeAgo} ago</Text>
            </View>

            <View style={styles.divider} />
          </View>
        );
      })}
    </ScrollView>
  );
}


function SearchScreen() {
  return (
    <ScrollView style={styles.screen}>
      {/* search bar (not functional, just looks like one) */}
      <View style={styles.searchBarWrap}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={16} color="gray" />
          <Text style={{ color: "gray", marginLeft: 8 }}>Search</Text>
        </View>
      </View>

      {/* 3-column image grid */}
      <View style={styles.grid}>
        {searchImages.map((img) => (
          <Image key={img.id} source={{ uri: img.uri }} style={styles.gridImage} />
        ))}
      </View>
    </ScrollView>
  );
}

function ReelsScreen() {
  return (
    <ScrollView style={[styles.screen, { backgroundColor: "black" }]} pagingEnabled>
      {reels.map((reel) => (
        <View key={reel.id} style={styles.reelCard}>
          <Image source={{ uri: reel.image }} style={styles.reelImage} />

          {/* dark overlay so text is readable */}
          <View style={styles.reelOverlay} />

          {/* right side action buttons */}
          <View style={styles.reelSide}>
            <Ionicons name="heart-outline" size={28} color="white" />
            <Text style={styles.reelSideText}>{reel.likes}</Text>
            <Ionicons name="chatbubble-outline" size={28} color="white" style={{ marginTop: 20 }} />
            <Text style={styles.reelSideText}>Comments</Text>
            <Ionicons name="paper-plane-outline" size={28} color="white" style={{ marginTop: 20 }} />
            <Text style={styles.reelSideText}>Share</Text>
          </View>

          {/* bottom info */}
          <View style={styles.reelBottom}>
            <View style={{ flexDirection: "row", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <Image source={{ uri: reel.avatar }} style={styles.reelAvatar} />
              <Text style={styles.reelUsername}>{reel.user}</Text>
              <TouchableOpacity style={styles.followBtn}>
                <Text style={{ color: "white", fontSize: 12, fontWeight: "600" }}>Follow</Text>
              </TouchableOpacity>
            </View>
            <Text style={styles.reelCaption}>{reel.caption}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: { borderTopWidth: 0.5, borderTopColor: "#ddd" },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons name={focused ? "home" : "home-outline"} size={26} color="black" />
            ),
          }}
        />
        <Tab.Screen
          name="Search"
          component={SearchScreen}
          options={{
            tabBarIcon: ({ focused }) => (
              <Ionicons name={focused ? "search" : "search-outline"} size={26} color="black" />
            ),
          }}
        />
        <Tab.Screen
          name="Reels"
          component={ReelsScreen}
          options={{
            tabBarIcon: () => (
              <Ionicons name="film-outline" size={26} color="black" />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "white",
  },

  navbar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 14,
    paddingTop: 50,
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
  },
  logo: {
    fontSize: 24,
    fontWeight: "bold",
    fontStyle: "italic",
  },

  storiesRow: {
    paddingVertical: 10,
    paddingHorizontal: 10,
  },
  storyItem: {
    alignItems: "center",
    marginRight: 12,
    width: 65,
  },
  storyRing: {
    borderWidth: 2,
    borderColor: "#e2527a",
    borderRadius: 999,
    padding: 2,
  },
  storyAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: "white",
  },
  storyName: {
    fontSize: 10,
    marginTop: 4,
    textAlign: "center",
    color: "#333",
  },

  divider: {
    height: 0.5,
    backgroundColor: "#ddd",
  },

  post: {
    marginBottom: 4,
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    gap: 10,
  },
  postAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
  },
  postUsername: {
    fontWeight: "600",
    fontSize: 13,
  },
  postLocation: {
    fontSize: 11,
    color: "gray",
  },
  postImage: {
    width: SCREEN_WIDTH,
    height: SCREEN_WIDTH,
  },
  postActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  postMeta: {
    paddingHorizontal: 14,
    paddingBottom: 10,
    gap: 3,
  },
  likesText: {
    fontWeight: "600",
    fontSize: 13,
  },
  captionText: {
    fontSize: 13,
  },
  timeText: {
    color: "gray",
    fontSize: 10,
  },
  searchBarWrap: {
    padding: 12,
    paddingTop: 50,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#efefef",
    borderRadius: 10,
    padding: 8,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  gridImage: {
    width: SCREEN_WIDTH / 3 - 1,
    height: SCREEN_WIDTH / 3 - 1,
    margin: 0.5,
  },

  reelCard: {
    width: SCREEN_WIDTH,
    height: Dimensions.get("window").height,
    position: "relative",
  },
  reelImage: {
    width: "100%",
    height: "100%",
    position: "absolute",
    resizeMode: "cover",
  },
  reelOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: 200,
    backgroundColor: "rgba(0,0,0,0.4)",
  },
  reelSide: {
    position: "absolute",
    right: 12,
    bottom: 100,
    alignItems: "center",
  },
  reelSideText: {
    color: "white",
    fontSize: 11,
    marginTop: 2,
  },
  reelBottom: {
    position: "absolute",
    bottom: 30,
    left: 14,
    right: 60,
  },
  reelAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: "white",
  },
  reelUsername: {
    color: "white",
    fontWeight: "600",
    fontSize: 13,
  },
  followBtn: {
    borderWidth: 1,
    borderColor: "white",
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  reelCaption: {
    color: "white",
    fontSize: 13,
  },
});