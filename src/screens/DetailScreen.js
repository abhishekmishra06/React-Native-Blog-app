// src/screens/DetailScreen.js
import React from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  Linking,
  useWindowDimensions,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import RenderHTML from "react-native-render-html";
import { decode } from "html-entities";

/**
 * DetailScreen expects route.params.blog where blog.content contains HTML string.
 */
export default function DetailScreen({ route, navigation }) {
  const { width } = useWindowDimensions();
  const { blog } = route.params || {};

  // Fallback if content is undefined
  const rawHtml = blog?.content ? String(blog.content) : "<p>No content</p>";

  // Optional: decode HTML entities (not strictly necessary for RenderHTML)
  const html = decode(rawHtml);

  // Customize how links should be handled
  const onLinkPress = (_evt, href) => {
    // open in external browser
    if (href) {
      Linking.canOpenURL(href)
        .then((supported) => {
          if (supported) {
            return Linking.openURL(href);
          }
        })
        .catch((err) => {
          console.warn("Cannot open link:", err);
        });
    }
  };

  // Optional: Provide custom tags/styles or allowlist
  const tagsStyles = {
    p: { color: "#222", fontSize: 16, lineHeight: 24, marginBottom: 8 },
    strong: { fontWeight: "700" },
    ul: { marginVertical: 6, paddingLeft: 18 },
    li: { marginBottom: 6, color: "#222", fontSize: 16 },
    a: { color: "#0b69ff", textDecorationLine: "underline" },
  };

  // Render images using their native <Image> - default behavior works, but you can customize
  const renderersProps = {
    img: {
      enableExperimentalPercentWidth: true,
    },
  };

  return (
    console.log(blog),
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 40 }}>
      {/* optional header image */}
      {blog?.blog_img ? (
        <Image
          source={{ uri: blog.blog_img }}
          style={styles.headerImage}
          resizeMode="cover"
        />
      ) : null}

      <View style={styles.contentWrap}>
        <Text style={styles.title}>{blog?.title ?? "Untitled"}</Text>

        {/* meta / small details */}
        {blog?.read_time ? (
          <Text style={styles.meta}>{blog.read_time}</Text>
        ) : null}

         <RenderHTML
          contentWidth={width - 32}
          source={{ html }}
          baseStyle={{ color: "#222" }}
          tagsStyles={tagsStyles}
          renderersProps={renderersProps}
          onLinkPress={onLinkPress}
          defaultTextProps={{ selectable: true }}
        />
      </View>

      {/* optional bottom action to go back */}
      <View style={{ padding: 16 }}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Text style={{ color: "#fff", fontWeight: "700" }}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  headerImage: {
    width: "100%",
    height: 250,
  },
  contentWrap: { padding: 16 },
  title: { fontSize: 22, fontWeight: "800", marginBottom: 8, color: "#111" },
  meta: { color: "#666", marginBottom: 10 },
  backButton: {
    backgroundColor: "#270061",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
  },
});
