import 'react-native-gesture-handler';
import { useFonts } from "expo-font";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from 'expo-status-bar';
import Appwraper from "./src/nav/AppWrapper";
import React, { useEffect } from "react";
import { AuthProvider } from './src/context/AuthContext';
import { I18nManager } from "react-native";
import socket from './src/socket';

I18nManager.forceRTL(false);
I18nManager.allowRTL(false);
SplashScreen.preventAutoHideAsync();
export default function App() {

  useEffect(() => {
    function onConnect() {
      // setIsConnected(true);
      console.log("conected");
    }

    function onDisconnect() {
      // setIsConnected(false);
      console.log("onDisconnect");
    }

    function onFooEvent(value) {
      // setFooEvents(previous => [...previous, value]);
    }

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('foo', onFooEvent);

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('foo', onFooEvent);
    };
  }, [socket]);

  const [fontsLoaded] = useFonts({
    Cairo: require("./assets/fonts/Cairo.ttf"),
    Alexandria: require("./assets/fonts/Alexandria.ttf"),
    ElMessiri: require("./assets/fonts/ElMessiri.ttf"),
    Marhey: require("./assets/fonts/Marhey.ttf"),
  });
  if (!fontsLoaded) {
    return null;
  }
  return (
    <AuthProvider>
      <StatusBar style="auto" />
      <Appwraper />
    </AuthProvider>
  );
}
