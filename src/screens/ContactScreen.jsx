// src/screens/ContactScreen.jsx
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, TouchableOpacity, I18nManager } from 'react-native';
import AppLayout from '../components/AppLayout';

const ContactScreen = () => {
  const openLink = (url) => {
    Linking.openURL(url).catch(err => console.error("Failed to open URL:", err));
  };

  return (
    <AppLayout>
      <ScrollView contentContainerStyle={styles.container}>

        {/* כותרת בסגנון העמודים האחרים */}
        <View style={styles.topBox}>
          <Text style={styles.topText}>צור קשר</Text>
        </View>

        {/* כרטיסים */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>פרטי יצירת קשר</Text>
          <Text style={styles.cardText}>הצב"י מאיר ליאור לוי יצ"ו</Text>
          <Text style={styles.cardText}>טלפון: 02-6420535</Text>

          <Text
            style={styles.link}
            onPress={() => openLink('mailto:meirliorlevi@gmail.com')}
          >
            דוא"ל: meirliorlevi@gmail.com
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>קישורים נוספים</Text>

          <Text style={styles.cardText}>מערכת נדרים פלוס:</Text>

          <TouchableOpacity onPress={() => openLink('https://matara.pro/nedarimplus/Forms/939.html')}>
            <Text style={styles.link}>matara.pro/nedarimplus/Forms/939.html</Text>
          </TouchableOpacity>

          {/* רווח יפה */}
          <View style={{ height: 12 }} />

          <Text style={styles.cardText}>אתר יד מאיר:</Text>

          <TouchableOpacity onPress={() => openLink('https://yadmeir.co.il')}>
            <Text style={styles.link}>yadmeir.co.il</Text>
          </TouchableOpacity>
        </View>


        <View style={styles.card}>
          <Text style={styles.cardTitle}>רכישת הספר</Text>
          <Text style={styles.cardText}>
            לרכישת ספר שלחן ערוך המקוצר, נא לחייג למשרדי "פעולת צדיק": 03-6780070
          </Text>
        </View>

      </ScrollView>
    </AppLayout>
  );
};

export default ContactScreen;

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center', // ← ממרכז את כל התוכן
  },

  /* תיבת כותרת כמו About */
  topBox: {
    fontFamily: 'FrankRuhlLibre',
    backgroundColor: '#fff7e6',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 30,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    alignItems: 'center', // ← ממרכז את הטקסט בתוך הקופסה
  },
  topText: {
    fontSize: 22,
    textAlign: 'center',
    fontFamily: 'FrankRuhlLibre',
    color: '#5a4636',
  },

  /* כרטיסים */
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
    width: '100%', // ← תופס את כל רוחב המסך
  },
  cardTitle: {
    fontSize: 20,
    fontFamily: 'FrankRuhlLibre',
    color: '#2d3436',
    marginBottom: 10,
    textAlign: I18nManager.isRTL ? 'left' : 'right', // ← מיושר לצד ימין (בעברית)
  },
  cardText: {
    fontSize: 18,
    lineHeight: 26,
    color: '#444',
    textAlign: I18nManager.isRTL ? 'left' : 'right', // ← מיושר לצד ימין (בעברית)
    fontFamily: 'FrankRuhlLibre',
    marginBottom: 6,
  },

  /* קישורים */
  link: {
    fontSize: 18,
    fontFamily: 'FrankRuhlLibre',
    color: '#7d5c48',
    textDecorationLine: 'underline',
    marginTop: 4,
    textAlign: I18nManager.isRTL ? 'left' : 'right', // ← מיושר לצד ימין (בעברית)
  },
});