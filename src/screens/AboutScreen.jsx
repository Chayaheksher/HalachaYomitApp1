// ============================================
// AboutScreen.js - תיקון סופי עם פונט KeterYG-Medium
// ============================================
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, I18nManager } from 'react-native';
import AppLayout from '../components/AppLayout';

const AboutScreen = () => {
  const sections = [
    { title: 'רקע', text: 'ארגון "אור ההלכה" להכנת תוכנית לימוד הלכה יומית שנתית, המועילה למתחילים וליודעים להזכירם אם שכחו.' },
    { title: 'אפליקציה – הלכה יומית', text: 'כעת ניתן להגיע בלחיצת כפתור לאותן ההלכות היומיות, בצורה נוחה, מודרנית וממוקדת.' },
    { title: 'בוקר טוב ומוצלח', text: 'פתיחת היום עם הלכה יומית מעניקה השפעה חיובית לכל היום. הזדמנות להתחיל את היום ברוחניות.' },
    { title: 'בית מדרש גדול', text: 'מאות מנויים לומדים כל יום יחד איתכם – תמיד מרגישים חלק מקהילה גדולה של לומדים.' },
    { title: 'סדר ההלכות', text: 'ההלכות מסודרות לפי נושאים ואירועי מעגל השנה, עם דגש על הלכה למעשה.' },
    { title: 'שווה לכל נפש', text: 'ההלכות מתאימות לגברים ולנשים, בלדי ושאמי, בארץ ובתפוצות.' },
    { title: 'בן העולם הבא...', text: 'לימוד הלכה יומית מאפשר להיות חלק מ"בן העולם הבא" – מעשה יומי שמקרב לרוחניות.' },
    { title: 'עזרה', text: 'שאלות ותמיהות – ניתן לשלוח מייל ונחזור עם תשובה, כולל וידאו או אודיו אם יש צורך.' },
  ];

  return (
    <AppLayout>
<ScrollView
  style={styles.scrollView}
  contentContainerStyle={styles.container}
>

        {/* כותרת */}
        <View style={styles.topBox}>
          <Text style={styles.topText}>לק״י</Text>
          <Text style={styles.title}>הלכה יומית לקהילות קודש תימן</Text>
          <Text style={styles.subtitle}>מתוך הספר "שלחן ערוך המקוצר"</Text>
        </View>

        {/* כרטיסים */}
        {sections.map((section, idx) => (
          <View key={idx} style={styles.card}>
            <Text style={styles.cardTitle}>{section.title}</Text>
            <Text style={styles.cardText}>{section.text}</Text>
          </View>
        ))}

        <Text style={styles.footerNote}>לא לשכוח – עיון בספר מומלץ מאוד!</Text>

        {/* תמונה תחתונה */}
        <View style={styles.imageContainer}>
          <Image
            source={require('../../assets/GreetingLetter.jpg')}
            style={styles.bottomImage}
            resizeMode="contain"
          />
        </View>

      </ScrollView>
    </AppLayout>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: 'center', // ← זה חשוב!
  },

  /* כותרת */
  topBox: {
      fontFamily: 'FrankRuhlLibre',
    backgroundColor: '#fff7e6',
    borderRadius: 30,
    paddingVertical: 12,
    paddingHorizontal: 25,
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
    alignItems: 'center', // ← זה חשוב!
  },
  topText: {
    fontSize: 22,
    textAlign: 'center',
fontFamily: 'FrankRuhlLibre',
    color: '#5a4636',
    marginBottom: 4,
  },
  title: {
    fontSize: 22,
    textAlign: 'center',
fontFamily: 'FrankRuhlLibre',
    color: '#2d3436',
  },
  subtitle: {
    textAlign: 'center',
fontFamily: 'FrankRuhlLibre',
 color: '#6d6d6d',
    marginTop: 4,
    fontSize: 17,
  },

  /* כרטיסים */
  card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 18,
    marginBottom: 20,
    elevation: 2,
    width: '100%', // ← זה חשוב!
  },
  cardTitle: {
    fontSize: 20,
fontFamily: 'FrankRuhlLibre',
    color: '#2d3436',
    marginBottom: 10,
    textAlign: 'justify',
    writingDirection: 'rtl',
  },
  cardText: {
    fontSize: 18,
    lineHeight: 26,
    color: '#444',
  fontFamily: 'FrankRuhlLibre',
    textAlign: 'justify',
    writingDirection: 'rtl',
  },

  footerNote: {
    textAlign: 'justify',
    writingDirection: 'rtl',
    fontFamily: 'FrankRuhlLibre',
    color: '#7d5c48',
    fontSize: 20,
    marginTop: 25,
  },

  imageContainer: {
    marginTop: 20,
    alignItems: 'center',
    marginBottom: 40,
    width: '100%',
  },
  bottomImage: {
    width: '100%',
    height: 500,
    borderRadius: 12,
  },
  scrollView: {
  direction: 'rtl',
  writingDirection: 'rtl',
},

});

export default AboutScreen;