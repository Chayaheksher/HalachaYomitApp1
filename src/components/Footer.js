import React from 'react';
import {
  View,
  ImageBackground,
  Pressable,
  StyleSheet,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const Footer = () => {
  const navigation = useNavigation();

  const handlePress = (target) => {
    if (target === 'home') navigation.replace('ראשי');
    if (target === 'pray') navigation.replace('תפילה');
    if (target === 'questions') navigation.replace('מבחן חודשי');
    if (target === 'about') navigation.replace('אודות');
    if (target === 'contact') navigation.replace('צור קשר');
  };

  const zones = {
    home:      { left: '2%',  width: '14%' },
    pray:      { left: '19%', width: '15%' },
    questions: { left: '36%', width: '26%' },
    about:     { left: '64%', width: '15%' },
    contact:   { left: '82%', width: '16%' },
  };

  return (
    <View style={styles.footerWrapper}>
      <ImageBackground
        source={require('../../assets/footer.png')}
        style={styles.footerImage}
        resizeMode="cover"
      >

        <Pressable style={[styles.zone, zones.contact]}   onPress={() => handlePress('contact')} />
        <Pressable style={[styles.zone, zones.about]}     onPress={() => handlePress('about')} />
        <Pressable style={[styles.zone, zones.questions]} onPress={() => handlePress('questions')} />
        <Pressable style={[styles.zone, zones.pray]}      onPress={() => handlePress('pray')} />
        <Pressable style={[styles.zone, zones.home]}      onPress={() => handlePress('home')} />

      </ImageBackground>
    </View>
  );
};

export default Footer;

const styles = StyleSheet.create({
  footerWrapper: {
    width: '100%',
    alignItems: 'center',
    backgroundColor: 'transparent',
  },

  footerImage: {
    width: '100%',
    height: 70,       // ← גובה יציב — סוף סוף נראה טוב גם לרוחב
    justifyContent: 'center',
  },

  zone: {
    position: 'absolute',
    top: '25%',
    height: '50%',
  },
});
