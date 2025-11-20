import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { I18nManager, View, Text } from 'react-native';

// מסכים
import HomeScreen from './src/screens/HomeScreen';
import AboutScreen from './src/screens/AboutScreen';
import ContactScreen from './src/screens/ContactScreen';
import PrayScreen from './src/screens/PrayScreen';
import MonthTestScreen from './src/screens/MonthTestScreen';
import SplashScreen from './src/screens/SplashScreen';

// הפעלה מלאה של RTL – חייב להיות בחוץ
I18nManager.allowRTL(true);
I18nManager.forceRTL(true);

// פונט גלובלי – לא דורס styles מקומיים!
if (!Text.defaultProps) Text.defaultProps = {};
Text.defaultProps.style = {
  ...(Text.defaultProps.style || {}),
  fontFamily: 'keter-yg'
};

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <View style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Splash"
          screenOptions={{ headerShown: false, animation: 'none' }}
        >
          <Stack.Screen name="Splash" component={SplashScreen} />
          <Stack.Screen name="ראשי" component={HomeScreen} />
          <Stack.Screen name="אודות" component={AboutScreen} />
          <Stack.Screen name="צור קשר" component={ContactScreen} />
          <Stack.Screen name="תפילה" component={PrayScreen} />
          <Stack.Screen name="מבחן חודשי" component={MonthTestScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </View>
  );
}
