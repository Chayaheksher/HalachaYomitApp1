import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import AppLayout from '../components/AppLayout';

export default function PrayScreen() {
    return (
        <AppLayout>
            <View style={styles.container}>
                <ScrollView contentContainerStyle={styles.contentContainer}>

                    {/* כותרת עליונה */}
                    <View style={styles.dateBox}>
                        <Text style={styles.dateText}>תפילות לפני ואחרי הלימוד</Text>
                    </View>

                    {/* כרטיס 1 */}
                    <View style={styles.halachaBox}>
                        <Text style={styles.halachaTitle}>קודם הלימוד יאמר:</Text>

                        <Text style={styles.paragraph}>
                            יהי רצון מלפניך ה' אלוהי שלא אכשל בדבר הלכה,
                            שלא אומר על טמא טהור ועל טהור טמא,
                            ולא על מותר אסור ולא על אסור מותר.
                            ואל אכשל בדבר הלכה וישמחו בי חבריי,
                            ואל ייכשלו חבריי בדבר הלכה ואשמח בהם.
                            בשם ה' אל עולם נעשה ונצליח.
                            כל ישראל יש להם חלק לעולם הבא שנאמר:
                            "ועמך כולם צדיקים לעולם יירשו ארץ,
                            נצר מטעי, מעשה ידי להתפאר".
                        </Text>
                    </View>

                    {/* כרטיס 2 */}
                    <View style={styles.halachaBox}>
                        <Text style={styles.halachaTitle}>
בסוף לימודו יאמר מודה וכו. ויש נוהגים להקדים פסוקים אלו:                        </Text>

                        <Text style={styles.paragraph}>
                            עזרי מעם ה' עושה שמים וארץ.{'\n'}
                            השלך על ה' יהבך והוא יכלכלך.{'\n'}
                            שמר תם וראה ישר כי אחרית לאיש שלום.{'\n'}
                            בטח בה' ועשה טוב שכן ארץ ורעה אמונה.{'\n'}
                            הנה אל ישועתי אבטח ולא אפחד,
                            כי עזי וזמרת י־ה ה' ויהי לי לישועה.
                        </Text>

                        <Text style={styles.paragraph}>
                            מודה אני לפניך ה' אלוהי ששמת חלקי מיושבי בית המדרש
                            ולא שמת חלקי מיושבי קרנות.
                            שאני משכים והם משכימים,
                            אני משכים לדברי תורה והם משכימים לדברים בטלים.
                            אני עמל והם עמלים,
                            אני עמל ומקבל שכר והם עמלים ואינם מקבלים שכר.
                            אני רץ והם רצים,
                            אני רץ לחיי העולם הבא והם רצים לבאר שחת.
                            שנאמר: "ואתה אלוהים תורידם לבאר שחת…"
                        </Text>

                        <Text style={styles.paragraph}>
                            ויבטחו בך יודעי שמך כי לא עזבת דורשיך ה'.
                            כי כל העמים ילכו איש בשם אלוהיו
                            ואנחנו נלך בשם ה' אלוהינו לעולם ועד.
                        </Text>

                        <Text style={styles.footerNote}>
                            אם יש עשרה – אומרים ר' חנניא וכו' ואחריו קדיש דרבנן.{'\n'}
                            (עיין שו"ע המקוצר ח"א סי' כ"ה ס"ג)
                        </Text>
                    </View>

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
        fontSize: 22,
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
        writingDirection: 'rtl',
        alignSelf: 'right',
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
        lineHeight: 28,
        color: '#444',
        marginBottom: 15,
        textAlign: 'justify',
        writingDirection: 'rtl',
    },

    footerNote: {
        fontFamily: 'FrankRuhlLibre',
        fontSize:17,
        lineHeight: 24,
        color: '#777',
        marginTop: 10,
        writingDirection: 'rtl',
    },
});
