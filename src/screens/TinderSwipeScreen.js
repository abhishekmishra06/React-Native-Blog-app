// import React, { useEffect, useState } from "react";
// import { View, Text, TouchableOpacity, Image, ActivityIndicator, ScrollView , useWindowDimensions} from "react-native";
// import Swiper from "react-native-deck-swiper";
// import LinearGradient from "react-native-linear-gradient";
// import Toast from "react-native-toast-message";
// import { getBlogsRepo } from "../api/getBlogsRepo";
// import Icon from "react-native-vector-icons/MaterialCommunityIcons";
// import RenderHTML from "react-native-render-html";
// import { decode } from "html-entities";

// export default function TinderSwipeScreen({ navigation }) {
//   const [blogs, setBlogs] = useState([]);
//   const [filteredBlogs, setFilteredBlogs] = useState([]);
//   const [selectedCategory, setSelectedCategory] = useState("");
//   const [loading, setLoading] = useState(true);
//   const { width } = useWindowDimensions();

//   const categories = ["Health", "Technology", "Finance", "Travel", "Food"];

//   useEffect(() => {
//     fetchBlogs();
//   }, []);

//   const fetchBlogs = async () => {
//     setLoading(true);
//     const result = await getBlogsRepo();
//     if (result.success) {
//       setBlogs(result.data.data || []);
//       console.log(result.data.data);
//       setFilteredBlogs(result.data.data || []);
//     } else {
//       Toast.show({ type: "error", text1: result.message });
//     }
//     setLoading(false);
//   };

//   const handleCategory = (cat) => {
//     if (cat === selectedCategory) {
//       setSelectedCategory("");
//       setFilteredBlogs(blogs);
//     } else {
//       setSelectedCategory(cat);
//       const filtered = blogs.filter((b) => b.category === cat);
//       setFilteredBlogs(filtered);
//     }
//   };


//   if (loading) {
//     return (
//       <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
//         <ActivityIndicator size="large" color="#270061" />
//         <Text style={{ color: "#270061", marginTop: 10 }}>Loading...</Text>
//       </View>
//     );
//   }

//   if (filteredBlogs.length === 0) {
//     return (
//       <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
//         <Text style={{ fontSize: 22, color: "#000" }}>No blogs found</Text>
//         <TouchableOpacity onPress={fetchBlogs} style={{ marginTop: 20 }}>
//           <Text style={{ color: "blue" }}>Tap to retry</Text>
//         </TouchableOpacity>
//       </View>
//     );
//   }

//   return (
//     <LinearGradient colors={["#000000", "#444444"]} style={{ flex: 1 }}>
//       {/* <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 50, paddingHorizontal: 10 }}>
//         {categories.map((cat) => (
//           <TouchableOpacity
//             key={cat}
//             onPress={() => handleCategory(cat)}
//             style={{
//                height: 40, 
//               backgroundColor: selectedCategory === cat ? "#270061" : "rgba(255,255,255,0.2)",
//               paddingVertical: 8,
//               paddingHorizontal: 16,
//               borderRadius: 20,
//               marginHorizontal: 8,

//             }}
//           >
//             <Text style={{ color: "#fff" }}>{cat}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView> */}

//       <ScrollView
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         style={{ marginTop: 50, paddingHorizontal: 10 }}
//       >
//         {categories.map((cat) => (
//           <TouchableOpacity
//             key={cat}
//             onPress={() => handleCategory(cat)}
//             style={{
//               backgroundColor:
//                 selectedCategory === cat ? "#270061" : "rgba(255,255,255,0.2)",
//               paddingVertical: 8,
//               paddingHorizontal: 16,
//               borderRadius: 20,
//               marginHorizontal: 8,
//             }}
//           >
//             <Text style={{ color: "#fff", fontWeight: "500" }}>{cat}</Text>
//           </TouchableOpacity>
//         ))}
//       </ScrollView>

//       <View style={{ flex: 1, marginTop: 20 }}>
//         <Swiper
//           cards={filteredBlogs}
//           stackSize={3}
//           backgroundColor="transparent"
//           renderCard={(card) => (


//             <View
//               style={{
//                 backgroundColor: "#fff",
//                 borderRadius: 20,
//                 height: "75%",
//                 marginHorizontal: 20,
//                 padding: 12,
//                 shadowColor: "#000",
//                 shadowOpacity: 0.3,
//                 shadowRadius: 6,
//                 elevation: 6,
//               }}
//             >
//               {/* Blog Title */}
//               <Text
//                 style={{
//                   fontSize: 18,
//                   fontWeight: "700",
//                   color: "#000",
//                   marginBottom: 6,
//                 }}
//               >
//                 {card.title}
//               </Text>

//               {/* Blog Image */}
//               <Image
//                 source={{ uri: card.blog_img }}
//                 style={{
//                   width: "100%",
//                   height: 200,
//                   borderRadius: 10,
//                   marginBottom: 10,
//                 }}
//                 resizeMode="cover"
//               />

//                {/* <Text
//                 numberOfLines={3}
//                 style={{
//                   color: "#444",
//                   marginBottom: 12,
//                   fontSize: 14,
//                   lineHeight: 20,
//                 }}
//               >
//                 {card.content}
//               </Text> */}

//                 {/* <RenderHTML
//                 contentWidth={width}
//                 source={{ html: card.content }}
//                 baseStyle={{ color: "#444", fontSize: 14, lineHeight: 20 }}
//               /> */}

//               <RenderHTML
//   contentWidth={width}
//   source={{ html: shortHTML }}
//   baseStyle={{
//     color: "#444",
//     fontSize: 14,
//     lineHeight: 20,
//   }}
// />

//               {/* Read More Button */}
//               <TouchableOpacity
//                 onPress={() => navigation.navigate("Detail", { blog: card })}
//                 style={{
//                   backgroundColor: "#E63946",
//                   paddingVertical: 12,
//                   borderRadius: 10,
//                   alignItems: "center",
//                   marginTop: "auto",
//                 }}
//               >
//                 <Text
//                   style={{
//                     color: "#fff",
//                     fontWeight: "bold",
//                     fontSize: 16,
//                     letterSpacing: 1,
//                   }}
//                 >
//                   READ MORE
//                 </Text>
//               </TouchableOpacity>
//             </View>




//           )}
//         />
//       </View>


//  <View
//   style={{
//     flexDirection: "row",
//     justifyContent: "space-around",
//     alignItems: "center",
//     marginBottom: 40,
//   }}
// >
//   <TouchableOpacity
//     onPress={fetchBlogs}
//     style={{
//       backgroundColor: "rgba(255,255,255,0.1)",
//       padding: 14,
//       borderRadius: 40,
//     }}
//   >
//     <Icon name="reload" size={28} color="#fff" />
//   </TouchableOpacity>

//   <TouchableOpacity
//     onPress={() => Toast.show({ text1: "Added to favorites ❤️" })}
//     style={{
//       backgroundColor: "rgba(255,255,255,0.1)",
//       padding: 16,
//       borderRadius: 40,
//     }}
//   >
//     <Icon name="heart" size={30} color="#E63946" />
//   </TouchableOpacity>

//   <TouchableOpacity
//     onPress={() => Toast.show({ text1: "Share feature coming soon!" })}
//     style={{
//       backgroundColor: "rgba(255,255,255,0.1)",
//       padding: 14,
//       borderRadius: 40,
//     }}
//   >
//     <Icon name="share-variant" size={28} color="#fff" />
//   </TouchableOpacity>
// </View>



//       <Toast />
//     </LinearGradient>
//   );
// }
import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ScrollView,
  ActivityIndicator,
  useWindowDimensions,
} from "react-native";
import Swiper from "react-native-deck-swiper";
import LinearGradient from "react-native-linear-gradient";
import { decode } from "html-entities";
import Toast from "react-native-toast-message";
import { getBlogsRepo } from "../api/getBlogsRepo";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
 
export default function TinderSwipeScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const swiperRef = useRef(null);

  const [blogs, setBlogs] = useState([]);
  const [filteredBlogs, setFilteredBlogs] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [loading, setLoading] = useState(true);

  const categories = ["Health", "Technology", "Finance", "Travel", "Food"];

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    setLoading(true);
    const result = await getBlogsRepo();
    if (result.success) {
      const data = result.data.data || [];
      setBlogs(data);
      setFilteredBlogs(data);
    } else {
      Toast.show({ type: "error", text1: result.message });
    }
    setLoading(false);
  };

  const handleCategory = (cat) => {
    if (cat === selectedCategory) {
      setSelectedCategory("");
      setFilteredBlogs(blogs);
    } else {
      setSelectedCategory(cat);
      const filtered = blogs.filter((b) => b.category === cat);
      setFilteredBlogs(filtered);
    }
  };

  if (loading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color="#270061" />
        <Text style={{ color: "#270061", marginTop: 10 }}>Loading...</Text>
      </View>
    );
  }

  if (filteredBlogs.length === 0) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text style={{ fontSize: 22, color: "#000" }}>No blogs found</Text>
        <TouchableOpacity onPress={fetchBlogs} style={{ marginTop: 20 }}>
          <Text style={{ color: "blue" }}>Tap to retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <LinearGradient colors={["#000000", "#1c1c1c"]} style={{ flex: 1 }}>
      {/* Category Filter Bar */}
      <View
        style={{
          height: 70,
          justifyContent: "center",
          alignItems: "center",
          marginTop: 40,
        }}
      >
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{
            alignItems: "center",
            paddingHorizontal: 12,
          }}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              onPress={() => handleCategory(cat)}
              activeOpacity={0.8}
              style={{
                backgroundColor:
                  selectedCategory === cat ? "#270061" : "rgba(255,255,255,0.1)",
                paddingVertical: 8,
                paddingHorizontal: 20,
                borderRadius: 25,
                marginHorizontal: 6,
                borderWidth: selectedCategory === cat ? 0 : 1,
                borderColor: "rgba(255,255,255,0.2)",
                shadowColor: "#000",
                shadowOpacity: 0.3,
                shadowRadius: 5,
                elevation: selectedCategory === cat ? 3 : 0,
              }}
            >
              <Text
                style={{
                  color: "#fff",
                  fontWeight: "600",
                  fontSize: 14,
                }}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Tinder Card Swiper */}
      <View style={{ flex: 1, alignItems: "center", }}>
        <Swiper
          ref={swiperRef}
          cards={filteredBlogs}
          renderCard={(card) => (
            <View
              style={{
                backgroundColor: "#fff",
                borderRadius: 20,
                padding: 14,
                width: width * 0.9,
                // height: "75%",
                shadowColor: "#000",
                shadowOpacity: 0.25,
                shadowRadius: 8,
                // elevation: 5,
              }}
            >
              {/* Blog Image */}
              <Image
                source={{ uri: card.blog_img }}
                style={{
                  width: "100%",
                  height: 180,
                  borderRadius: 10,
                  marginBottom: 12,
                }}
                resizeMode="cover"
              />

              {/* Blog Title */}
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "700",
                  color: "#000",
                  marginBottom: 6,
                }}
              >
                {card.title}
              </Text>

              {/* Blog Content (only 2 lines) */}
              <Text
                numberOfLines={2}
                ellipsizeMode="tail"
                style={{
                  color: "#444",
                  fontSize: 14,
                  lineHeight: 20,
                  marginBottom: 12,
                }}
              >
                {decode(card.content.replace(/<[^>]+>/g, ""))}
              </Text>

              {/* Read More Button */}
              <TouchableOpacity
                onPress={() => navigation.navigate("Detail", { blog: card })}
                style={{
                  backgroundColor: "#e74c3c",
                  paddingVertical: 10,
                  borderRadius: 12,
                  alignItems: "center",
                  // marginTop: "auto",
                }}
              >
                <Text
                  style={{
                    color: "#fff",
                    fontWeight: "700",
                    fontSize: 30,
                  }}
                >
                  READ MORE
                </Text>
              </TouchableOpacity>
            </View>
          )}
          stackSize={3}
          backgroundColor="transparent"
          cardIndex={0}
        />
      </View>


      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-around",
          alignItems: "center",
          marginBottom: 100,
        }}
      >

        <TouchableOpacity
          onPress={fetchBlogs}
          style={{
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: 14,
            borderRadius: 100,
          }}
        >
          <Icon name="reload" size={28} color="#fff" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => Toast.show({
            type: 'success', text1: "Added to favorites❤️", position: "bottom",
          })}
          style={{
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: 16,
            borderRadius: 100,
          }}
        >
          <Icon name="heart" size={30} color="#E63946" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => {
            console.log("Button clicked");
            Toast.show({
              type: "info",
              text1: "Share feature coming soon!",
              position: "bottom",
              visibilityTime: 2000,
            });
          }}
          style={{
            backgroundColor: "rgba(255,255,255,0.1)",
            padding: 14,
            borderRadius: 100,
          }}
        >
          <Icon name="share-variant" size={28} color="#fff" />
        </TouchableOpacity>
      </View>


      <Toast />
    </LinearGradient>
  );
}
