/**
 * React Native entry point for Android / iOS deployment
 * Wraps the offline-first web engine with a high-performance native WebView
 * and native bridge controls (haptics, hardware back button, status bar).
 */
import React, { useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  BackHandler,
  Platform,
  View
} from 'react-native';

// When running in full React Native environment, WebView is provided by 'react-native-webview'
// e.g.: import { WebView } from 'react-native-webview';

export default function NativeApp() {
  useEffect(() => {
    // Hardware back button handler for Android
    const onBackPress = () => {
      // Allow user to exit gracefully
      return false;
    };

    if (Platform.OS === 'android') {
      const sub = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => sub.remove();
    }
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0369a1" />
      <View style={styles.container}>
        {/*
          In React Native production APK:
          <WebView
            source={{ uri: 'file:///android_asset/dist/index.html' }} // bundled offline
            style={styles.webview}
            javaScriptEnabled={true}
            domStorageEnabled={true}
            allowsInlineMediaPlayback={true}
            scrollEnabled={true}
            bounces={false}
          />
        */}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0369a1'
  },
  webview: {
    flex: 1,
    backgroundColor: '#0f172a'
  }
});
