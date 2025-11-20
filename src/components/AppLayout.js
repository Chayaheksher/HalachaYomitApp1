import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import Footer from './Footer';

const AppLayout = ({ children }) => {
  return (
    <View style={styles.container}>

      {/* HEADER */}
      <Image
        source={require('../../assets/topBanner.png')}
        style={styles.banner}
      />

      {/* CONTENT */}
      <View style={styles.contentContainer}>
        {children}
      </View>

      {/* FOOTER */}
      <Footer />

    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF6',
    direction: 'rtl',
    writingDirection: 'rtl',
  },

  banner: {
    width: '100%',
    height: 120,      // ← גובה יציב, נראה מושלם גם לרוחב
    resizeMode: 'cover',
  },

  contentContainer: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 6,
  },
});

export default AppLayout;
