import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import AppLayout from '../components/AppLayout';
import { useNavigation } from '@react-navigation/native';

export default function SplashScreen() {
  const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 80,
        useNativeDriver: true,
      })
    ]).start();

    const timer = setTimeout(() => {
      navigation.replace("ראשי");
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AppLayout>
      <View style={styles.container}>
        <Animated.View
          style={[
            styles.card,
            { opacity: fadeAnim, transform: [{ scale: scaleAnim }] }
          ]}
        >
          {/* ✔ הפונט מוכרח מקומית — אין מצב שזה לא יעבוד */}
          <Text style={styles.title}>
            לימוד הלכה יומית ק"ק תימן
          </Text>

          <View style={styles.line} />
        </Animated.View>
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fffaf0',
  },

  card: {
    width: '82%',
    paddingVertical: 30,
    paddingHorizontal: 25,
    borderRadius: 22,
    backgroundColor: '#fffaf0',
    borderWidth: 3,
    borderColor: '#d4b36c',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 8,
    shadowOffset: { width: 0, height: 4 },
  },

  title: {
    fontSize: 30,
    fontWeight: '800',
    textAlign: 'center',
    color: '#2d3436',
    lineHeight: 46,

    // ⭐⭐⭐ זה הקטע הכי חשוב
    fontFamily: 'keter-yg',
  },

  line: {
    marginTop: 16,
    marginBottom: 12,
    height: 2,
    backgroundColor: '#d4b36c',
    width: '50%',
    alignSelf: 'center',
    borderRadius: 2,
  },
});
