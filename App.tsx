import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import SplashScreen from "./src/screens/SplashScreen";
import TinderCardSwipe from "./src/screens/TinderCardSwipe";
import TinderSwipeScreen from "./src/screens/TinderSwipeScreen";
import DetailScreen from "./src/screens/DetailScreen";
import Toast, { BaseToast, ErrorToast } from 'react-native-toast-message';

const Stack = createStackNavigator();


 

export default function App() {
  return (
        <>
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        
        <Stack.Screen name="TinderCardSwipe" component={TinderCardSwipe} />
        <Stack.Screen name="TinderSwipe" component={TinderSwipeScreen} />

                <Stack.Screen name="Detail" component={DetailScreen} />

      </Stack.Navigator>
      <Toast/>
    </NavigationContainer>
     
        </>
  );
}
