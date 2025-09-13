import * as React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { View, Text, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// Create stack navigator
const Stack = createStackNavigator();

// Splash Screen
const SplashScreen = ({ navigation }) => {
  React.useEffect(() => {
    setTimeout(() => {
      navigation.replace('Home');
    }, 2000);
  }, [navigation]);

  return (
    <View style={styles.center}>
      <Text style={styles.title}>Financial Tracker</Text>
      <Text>Loading...</Text>
    </View>
  );
};

// Home Screen
const HomeScreen = () => (
  <View style={styles.center}>
    <Text style={styles.title}>Welcome to Your Financial Tracker</Text>
    <Text>Track expenses, set budgets, and more!</Text>
  </View>
);

// Main App
const App = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Splash">
        <Stack.Screen name="Splash" component={SplashScreen} options={{ headerShown: false }} />
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Home' }} />
      </Stack.Navigator>
    </NavigationContainer>
  </GestureHandlerRootView>
);

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
});

export default App;