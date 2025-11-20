import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { HDate } from '@hebcal/core';
import monthData from '../../assets/MonthTest.json';
import AppLayout from '../components/AppLayout';

export default function MonthTestScreen() {
  const [monthQuestions, setMonthQuestions] = useState(null);

  useEffect(() => {
    loadMonthQuestions();
  }, []);

  const loadMonthQuestions = () => {
    try {
      const today = new Date();
      const hdate = new HDate(today);

      const hebrewMonth = hdate.getMonth(); // מספר חודש עברי

      // מציאת החודש מתוך JSON
      const found = monthData.find((m) => m.month_number === hebrewMonth);

      if (found) {
        setMonthQuestions(found);
      } else {
        console.log('❌ חודש לא נמצא בקובץ JSON');
      }
    } catch (err) {
      console.log('❌ שגיאה:', err);
    }
  };

  return (
    <AppLayout>
      <View style={styles.container}>
        <ScrollView contentContainerStyle={styles.contentContainer}>

          {/* ❗ בועה עגולה – במקום תאריך מופיעה כותרת */}
          {monthQuestions && (
            <View style={styles.dateBox}>
              <Text style={styles.dateText}>שאלות חודש {monthQuestions.month}</Text>
            </View>
          )}

          {/* טקסט הכיסוי */}
          {monthQuestions && (
            <Text style={styles.coverageText}>{monthQuestions.coverage}</Text>
          )}

          {/* שאלות */}
          {monthQuestions ? (
            monthQuestions.questions.map((q, i) => (
              <View key={i} style={styles.questionBox}>
                <Text style={styles.questionText}>{q}</Text>
              </View>
            ))
          ) : (
            <Text style={styles.noData}>לא נמצאו שאלות לחודש זה</Text>
          )}
        </ScrollView>
      </View>
    </AppLayout>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, },
  contentContainer: { padding: 20 },

  // 🎨 בועה עגולה – עכשיו עם כותרת במקום תאריך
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
    fontSize: 22,
    fontWeight: '600',
    textAlign: 'center',
    color: '#2d3436',
  },

  coverageText: {
    fontFamily: 'FrankRuhlLibre',
    fontSize: 20,
    color: '#444',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 20,
    color: '#7d5c48',
  },

  questionBox: {
    fontFamily: 'FrankRuhlLibre',
    backgroundColor: '#f9f9f9',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    elevation: 2,
  },
  questionText: {
    fontFamily: 'FrankRuhlLibre',
    fontSize: 18,
    lineHeight: 26,
    color: '#444',
  },

  noData: {
    fontSize: 18,
    color: 'red',
    textAlign: 'center',
    marginTop: 30,
  },
});
