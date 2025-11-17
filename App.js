import React, { useEffect } from "react";
import { StatusBar, SafeAreaView, Platform, LogBox } from "react-native";
import * as Updates from "expo-updates";
import Index from "./src/Index";
import AppConfig from "./src/AppConfig";
import 'react-native-gesture-handler';

export default function App() {
  LogBox.ignoreAllLogs();

  useEffect(() => {
    async function updateApp() {
      try {
        const { isAvailable } = await Updates.checkForUpdateAsync();
        if (isAvailable) {
          await Updates.fetchUpdateAsync();
          await Updates.reloadAsync();
        }
      } catch (error) {
        console.log("Erro ao buscar atualização OTA:", error);
      }
    }

    updateApp();
  }, []);

  const AppContent = (
    <>
      <StatusBar
        backgroundColor={AppConfig.ColorTheme}
        barStyle="light-content"
      />
      <Index />
    </>
  );

  if (Platform.OS === "ios") {
    return (
      <>
        <SafeAreaView style={{ flex: 0, backgroundColor: AppConfig.ColorTheme }} />
        <SafeAreaView style={{ flex: 1, backgroundColor: AppConfig.ColorTheme }}>
          {AppContent}
        </SafeAreaView>
      </>
    );
  } else {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: AppConfig.ColorTheme }}>
        {AppContent}
      </SafeAreaView>
    );
  }
}
