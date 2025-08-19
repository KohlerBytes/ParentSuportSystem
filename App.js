import React, { useState, useEffect, useRef } from 'react';
import { SafeAreaView, StyleSheet, Animated, useColorScheme } from 'react-native';
import HomeScreen from './screens/HomeScreen';
import ProgressScreen from './screens/ProgressScreen';

export default function App() {
  const [screen, setScreen] = useState('home');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scheme = useColorScheme();

  const isDark = scheme === 'dark';

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
  }, [screen]);

  const themeStyles = isDark ? darkStyles : lightStyles;

  return (
    <SafeAreaView style={[styles.container, themeStyles.container]}>
      <Animated.View style={{ flex: 1, opacity: fadeAnim }}>
        {screen === 'home' && <HomeScreen goToProgress={() => {
          fadeAnim.setValue(0);
          setScreen('progress');
        }} theme={themeStyles} />}
        {screen === 'progress' && <ProgressScreen goBack={() => {
          fadeAnim.setValue(0);
          setScreen('home');
        }} theme={themeStyles} />}
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

const lightStyles = StyleSheet.create({
  container: {
    backgroundColor: '#ff7f07fa',
  },
  text: {
    color: '#000',
  },
  button: {
    backgroundColor: '#007bff',
  },
});

const darkStyles = StyleSheet.create({
  container: {
    backgroundColor: '#121212',
  },
  text: {
    color: '#fff',
  },
  button: {
    backgroundColor: '#1e88e5',
  },
});
