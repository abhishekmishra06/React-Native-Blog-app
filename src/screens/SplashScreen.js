// import React, { useEffect, useState } from "react";
// import { View, Text, StyleSheet, Dimensions } from "react-native";
// import * as Animatable from "react-native-animatable";

// const { width } = Dimensions.get("window");

// const messages = [
//   "Welcome! Feel free to explore and share your thoughts with us!",
//   "Hey there! Take a look around and let us know what you think!",
//   "Welcome! We’d love to hear your opinions, so join the conversation!",
//   "Hello! Start exploring and share your ideas in the comments!",
//   "Welcome! Dive into our posts and feel free to leave your feedback!",
//   "Hey, welcome! Take a moment to explore and tell us your thoughts!",
//   "Welcome! Start reading and join the discussion with your comments!",
//   "Hello! Explore our content and let us know what stands out to you!",
//   "Welcome! Dive into our latest posts and feel free to engage!",
//   "Hey, welcome! Read, comment, and share your thoughts with us!",
// ];

// export default function SplashScreen({ navigation }) {
//     console.log("TinderSwipeScreen loaded"); 
 
//   useEffect(() => {
//     // Pick a random message
//     const random = messages[Math.floor(Math.random() * messages.length)];
//     setRandomMessage(random);

//     // Navigate after 8 seconds
//     const timer = setTimeout(() => {
//       navigation.replace("TinderSwipe");
//     }, 8000);

//     return () => clearTimeout(timer);
//   }, []);

//   // Custom typewriter animation
//   const TypewriterText = ({ text }) => {
//     const [displayText, setDisplayText] = useState("");
//     useEffect(() => {
//       let i = 0;
//       const interval = setInterval(() => {
//         setDisplayText((prev) => prev + text[i]);
//         i++;
//         if (i >= text.length) clearInterval(interval);
//       }, 60);
//       return () => clearInterval(interval);
//     }, []);
//     return (
//       <Text style={styles.text} numberOfLines={5}>
//         {displayText}
//       </Text>
//     );
//   };

//   return (
//     <View style={styles.container}>
//       <Animatable.View animation="fadeIn" duration={800}>
//         <TypewriterText text={randomMessage} />
//       </Animatable.View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#000",
//     alignItems: "center",
//     justifyContent: "center",
//     paddingHorizontal: 20,
//   },
//   text: {
//     fontSize: width < 400 ? 22 : 30,
//     fontWeight: "700",
//     color: "#fff",
//     textAlign: "center",
//   },
// });


import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Dimensions } from "react-native";
import * as Animatable from "react-native-animatable";

const { width } = Dimensions.get("window");

const messages = [
  "Welcome! Feel free to explore and share your thoughts with us!",
  "Hey there! Take a look around and let us know what you think!",
  "Welcome! We’d love to hear your opinions, so join the conversation!",
  "Hello! Start exploring and share your ideas in the comments!",
  "Welcome! Dive into our posts and feel free to leave your feedback!",
  "Hey, welcome! Take a moment to explore and tell us your thoughts!",
  "Welcome! Start reading and join the discussion with your comments!",
  "Hello! Explore our content and let us know what stands out to you!",
  "Welcome! Dive into our latest posts and feel free to engage!",
  "Hey, welcome! Read, comment, and share your thoughts with us!",
];

export default function SplashScreen({ navigation }) {
  const [randomMessage, setRandomMessage] = useState("");

  useEffect(() => {
    console.log("SplashScreen loaded ✅");

    // Pick a random message
    const random = messages[Math.floor(Math.random() * messages.length)];
    setRandomMessage(random);

    // Navigate after 8 seconds
    const timer = setTimeout(() => {
      navigation.replace("TinderSwipe");
    }, 8000);

    return () => clearTimeout(timer);
  }, []);

  // Inner Typewriter component
  const TypewriterText = ({ text }) => {
    const [displayText, setDisplayText] = useState("");
    useEffect(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayText((prev) => prev + text[i]);
        i++;
        if (i >= text.length) clearInterval(interval);
      }, 60);
      return () => clearInterval(interval);
    }, [text]);

    return (
      <Text style={styles.text} numberOfLines={5}>
        {displayText}
      </Text>
    );
  };

  return (
    <View style={styles.container}>
      <Animatable.View animation="fadeIn" duration={800}>
        <TypewriterText text={randomMessage} />
      </Animatable.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  text: {
    fontSize: width < 400 ? 22 : 30,
    fontWeight: "700",
    color: "#fff",
    textAlign: "center",
  },
});
