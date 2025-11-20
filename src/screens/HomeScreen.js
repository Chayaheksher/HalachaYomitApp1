import React, { useEffect, useState, useRef } from 'react';
import { View, Text, ScrollView, StyleSheet, AppState } from 'react-native';
import { HDate, Location, Zmanim } from '@hebcal/core';
import halachotData from '../../assets/HalachaYomit.json';
import AppLayout from '../components/AppLayout';

/** ⭐ מיפוי חודשי עברי → למיספור המיוחד שלך */
function hebrewMonthToCustomMonth(hMonth, isLeapYear) {
  if (!isLeapYear) {
    if (hMonth === 7) return 12;
    if (hMonth === 6) return null;
    return hMonth;
  }

  if (hMonth === 6) return 13;
  if (hMonth === 7) return 12;

  if (hMonth === 5) return 5;
  if (hMonth === 14) return 14;

  return hMonth;
}

/** ⭐ ניקוי ניקוד + המרה מדויקת של חשוון → מרחשוון */
function cleanHebrewDate(hebrewText) {
  if (!hebrewText) return "";

  // הסרת ניקוד מלא
  let cleaned = hebrewText.replace(/[\u0591-\u05C7]/g, "");

  // פיצול למילים
  let parts = cleaned.split(" ");

  // החלפה רק אם המילה *בדיוק* היא "חשון" או "חשוון"
  parts = parts.map(word => {
    const w = word.replace(/[^א-ת]/g, ""); // ניקוי גרשיים/סימנים
    if (w === "חשון" || w === "חשוון") {
      return "מרחשוון";
    }
    return word;
  });

  return parts.join(" ");
}

export default function HomeScreen() {
  const [todayHalacha, setTodayHalacha] = useState(null);

  const timerRef = useRef(null);
  const intervalRef = useRef(null);
  const appState = useRef(AppState.currentState);

  useEffect(() => {
    updateHalacha();

    intervalRef.current = setInterval(() => {
      checkIfNeedsUpdate();
    }, 60000);

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      clearTimeout(timerRef.current);
      clearInterval(intervalRef.current);
      subscription.remove();
    };
  }, []);

  const handleAppStateChange = (nextAppState) => {
    if (appState.current.match(/inactive|background/) && nextAppState === 'active') {
      checkIfNeedsUpdate();
    }
    appState.current = nextAppState;
  };

  /** ⭐ בדיקה אם צריך לרענן */
  const checkIfNeedsUpdate = () => {
    try {
      const now = new Date();
      const currentHebrew = new HDate(now).renderGematriya();

      if (!todayHalacha) {
        updateHalacha();
        return;
      }

      if (todayHalacha.hebrewDateText !== currentHebrew) {
        updateHalacha();
      }
    } catch (err) {
      console.log("שגיאה ב-checkIfNeedsUpdate:", err);
    }
  };

  /** ⭐ טוען הלכה יומית לפי הלוח העברי */
  const updateHalacha = () => {
    try {
      const now = new Date();

      const jerusalem = new Location(
        31.778, 35.235, false, 'Asia/Jerusalem', 'Jerusalem', 'IL'
      );

      const zmanim = new Zmanim(jerusalem, now, false);
      const dawn = zmanim.alotHaShachar();

      const tomorrow = new Date(now);
      tomorrow.setDate(now.getDate() + 1);

      const nextZmanim = new Zmanim(jerusalem, tomorrow, false);
      const nextDawn = nextZmanim.alotHaShachar();

      let hdate;
      if (now < dawn) {
        const yesterday = new Date(now);
        yesterday.setDate(now.getDate() - 1);
        hdate = new HDate(yesterday);
      } else {
        hdate = new HDate(now);
      }

      const hebrewDay = hdate.getDate();
      const hebcalMonth = hdate.getMonth();
      const isLeap = hdate.isLeapYear();

      const hebrewMonth = hebrewMonthToCustomMonth(hebcalMonth, isLeap);

      const found = halachotData.find(
        (item) =>
          item.hebrewDay === hebrewDay &&
          item.hebrewMonth === hebrewMonth
      );

      setTodayHalacha({
        ...found,
        hebrewDateText: hdate.renderGematriya(),
      });

      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        updateHalacha();
      }, nextDawn - now);

    } catch (error) {
      console.error('שגיאה בחישוב ההלכה:', error);
    }
  };

  return (
    <AppLayout>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>

          {todayHalacha && (
            <View style={styles.dateBox}>
              <Text style={styles.dateText}>
                היום {cleanHebrewDate(todayHalacha.hebrewDateText)}
              </Text>
            </View>
          )}

          {todayHalacha ? (
            todayHalacha.halachot.map((halacha, i) => (
              <View key={i} style={styles.halachaBox}>
                <Text style={styles.halachaTitle}>
                  סימן {halacha.siman} – {halacha.title}
                </Text>
                {halacha.content.map((p, j) => (
                  <Text key={j} style={styles.paragraph}>
                    {p}
                  </Text>
                ))}
              </View>
            ))
          ) : (
            <Text style={styles.text}>לא נמצאה הלכה להיום</Text>
          )}

        </ScrollView>
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  contentContainer: { padding: 20 },

  dateBox: {
    backgroundColor: '#fff7e6',
    borderRadius: 30,
    paddingVertical: 10,
    paddingHorizontal: 25,
    alignSelf: 'center',
    marginBottom: 25,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    elevation: 3,
  },

  dateText: {
      fontFamily: 'FrankRuhlLibre',
    fontSize:22,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2d3436',
  },

  halachaBox: {
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 25,
    elevation: 2,
  },

  halachaTitle: {
    fontFamily: 'FrankRuhlLibre',
    fontSize: 20,
    fontWeight: '600',
    color: '#2d3436',
    marginBottom: 10,
  },

 paragraph: {
  fontFamily: 'FrankRuhlLibre',
  fontSize: 18,
  lineHeight: 26,
  color: '#444',
  marginBottom: 15,
  textAlign: 'justify',
  writingDirection: 'rtl', 
},


  text: { fontSize: 16, lineHeight: 24, color: '#444' },
});
