import React, { useState, useEffect, useRef, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFocusEffect, useRoute } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import api from '../api/axios';

export default function MenuScreen() {
  const route = useRoute();
  const todayObj = new Date();
  const year = todayObj.getFullYear();
  const month = (todayObj.getMonth() + 1).toString().padStart(2, '0');
  const currentDay = todayObj.getDate().toString().padStart(2, '0');
  const todayStr = `${year}-${month}-${currentDay}`;

  const [selectedDate, setSelectedDate] = useState<string>(todayStr);
  const [menu, setMenu] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const scrollViewRef = useRef<ScrollView>(null);
  const [ratingData, setRatingData] = useState<{ average: number; total: number; myRate: number | null }>({ average: 0, total: 0, myRate: null });
  const [submittingRating, setSubmittingRating] = useState(false);
  const [localScore, setLocalScore] = useState<number>(0);

  // Bulunulan ayın günlerini dinamik olarak oluşturalım
  const daysInMonth = new Date(year, todayObj.getMonth() + 1, 0).getDate();
  const monthDates = Array.from({ length: daysInMonth }, (_, i) => {
    const d = (i + 1).toString().padStart(2, '0');
    const dayIndex = new Date(year, todayObj.getMonth(), i + 1).getDay();
    const dayNames = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
    return { dateString: `${year}-${month}-${d}`, dayNum: d, dayName: dayNames[dayIndex] };
  });

  const resetToToday = () => {
    setSelectedDate(todayStr);
    setTimeout(() => {
      const index = todayObj.getDate() - 1; 
      scrollViewRef.current?.scrollTo({ x: index * 77, animated: true });
    }, 300);
  };

  useFocusEffect(
    useCallback(() => {
      resetToToday();
      return () => {};
    }, [])
  );

  // Alttaki Tab tuşuna ikinci kez basıldığında burayı tetikler ve bugüne alır
  useEffect(() => {
    if ((route.params as any)?.refreshStamp) {
      resetToToday();
    }
  }, [(route.params as any)?.refreshStamp]);

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/menu?startDate=${selectedDate}&endDate=${selectedDate}`);
        if (res.data.data.length > 0) {
          const currentMenu = res.data.data[0];
          setMenu(currentMenu);
          // Oyları getir
          try {
            const rateRes = await api.get(`/rating/menu/${currentMenu.id}`);
            setRatingData({
              average: rateRes.data.data.averageScore,
              total: rateRes.data.data.totalVotes,
              myRate: rateRes.data.data.userRating
            });
          } catch (e) { console.log('Oyları çekerken hata', e); }
        } else {
          setMenu(null);
        }
      } catch (err) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, [selectedDate]);

  const submitRating = async () => {
    if (!menu || localScore === 0) return;
    setSubmittingRating(true);
    try {
      const res = await api.post('/rating', { menuId: menu.id, score: localScore });
      const rateRes = await api.get(`/rating/menu/${menu.id}`);
      setRatingData({
        average: rateRes.data.data.averageScore,
        total: rateRes.data.data.totalVotes,
        myRate: rateRes.data.data.userRating
      });
    } catch (e: any) {
      alert(e.response?.data?.message || 'Bir hata oluştu');
    } finally {
      setSubmittingRating(false);
    }
  };

  return (
    <LinearGradient colors={['#1e1b4b', '#0f111a']} style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Aylık Yemek Menüsü</Text>
        <Text style={styles.subtitle}>{todayObj.toLocaleString('tr-TR', { month: 'long', year: 'numeric' })}</Text>
      </View>

      <View style={styles.calendarContainer}>
        <ScrollView 
          ref={scrollViewRef}
          horizontal 
          showsHorizontalScrollIndicator={false} 
          contentContainerStyle={styles.calendarScroll}
        >
          {monthDates.map((item) => {
            const isSelected = item.dateString === selectedDate;
            const isToday = item.dateString === todayStr;
            const isWeekend = item.dayName === 'Cmt' || item.dayName === 'Paz';
            
            return (
              <TouchableOpacity 
                key={item.dateString} 
                onPress={() => setSelectedDate(item.dateString)}
                activeOpacity={0.7}
              >
                <LinearGradient 
                  colors={
                    isSelected 
                      ? ['#ec4899', '#6366f1'] 
                      : isToday 
                        ? ['#10b981', '#059669'] 
                        : ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']
                  }
                  style={[
                    styles.dateBox, 
                    isSelected && styles.dateBoxSelected, 
                    isWeekend && !isSelected && !isToday && { opacity: 0.5 },
                    isToday && !isSelected && { borderColor: '#34d399', borderWidth: 1 }
                  ]}
                >
                  <Text style={[styles.dayName, (isSelected || isToday) && styles.textSelected]}>{item.dayName}</Text>
                  <Text style={[styles.dayNum, (isSelected || isToday) && styles.textSelected, isWeekend && !isSelected && !isToday && { color: '#ef4444' }]}>{item.dayNum}</Text>
                </LinearGradient>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView contentContainerStyle={styles.menuContainer}>
        {loading ? (
          <ActivityIndicator color="#ec4899" size="large" style={{ marginTop: 40 }}/>
        ) : menu ? (
          <>
            <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.menuCard}>
            <View style={styles.menuHeader}>
              <Text style={styles.menuDateText}>{selectedDate.split('-').reverse().join('.')} Menüsü</Text>
              <View style={styles.badge}><Text style={styles.badgeText}>{menu.calories} kcal</Text></View>
            </View>
            
            <View style={styles.divider} />

            {menu.items.map((food: string, idx: number) => (
              <View key={idx} style={styles.foodRow}>
                <View style={styles.foodDot} />
                <Text style={styles.foodText}>{food}</Text>
              </View>
            ))}
          </LinearGradient>

          {/* Oylama Paneli */}
          <View style={{ marginTop: 24, padding: 24, borderRadius: 24, backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', alignItems: 'center' }}>
            {ratingData.myRate !== null ? (
              <View style={{ alignItems: 'center', paddingVertical: 10 }}>
                <Ionicons name="checkmark-circle" size={48} color="#10b981" />
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginTop: 12 }}>
                  Puanınız Kaydedildi 💖
                </Text>
                <Text style={{ color: '#94a3b8', fontSize: 14, marginTop: 8, textAlign: 'center' }}>
                  Geri bildiriminiz için teşekkür ederiz.
                </Text>
              </View>
            ) : (
              <>
                <Text style={{ color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 12 }}>
                  Bugünün Menüsünü Puanla
                </Text>
                <View style={{ flexDirection: 'row', gap: 8, marginBottom: 16 }}>
                  {[1, 2, 3, 4, 5].map(star => {
                    const isActive = star <= localScore;
                    return (
                      <TouchableOpacity 
                        key={star} 
                        onPress={() => setLocalScore(star)}
                        disabled={submittingRating}
                        activeOpacity={0.7}
                      >
                        <Ionicons 
                          name={isActive ? "star" : "star-outline"} 
                          size={40} 
                          color={isActive ? "#FBBF24" : "rgba(255,255,255,0.3)"} 
                        />
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {localScore > 0 && (
                  <TouchableOpacity
                    style={{ backgroundColor: '#6366f1', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12, marginBottom: 16, opacity: submittingRating ? 0.7 : 1 }}
                    onPress={submitRating}
                    disabled={submittingRating}
                  >
                    <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                      {submittingRating ? 'Gönderiliyor...' : 'Puanı Gönder'}
                    </Text>
                  </TouchableOpacity>
                )}

                {ratingData.total > 0 ? (
                  <Text style={{ color: '#94a3b8', fontSize: 14 }}>
                    {ratingData.average.toFixed(1)} / 5 Ortalama ({ratingData.total} oy)
                  </Text>
                ) : (
                  <Text style={{ color: '#94a3b8', fontSize: 14 }}>Henüz oylanmadı, ilk oyu sen ver!</Text>
                )}
              </>
            )}
          </View>
        </>
      ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>🍽️ Bu Tarihte Servis Yok</Text>
            <Text style={styles.emptyText}>Hafta sonu veya resmî tatil olması sebebiyle seçtiğiniz tarihte yemekhanemiz kapalıdır.</Text>
          </View>
        )}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 60, paddingBottom: 16 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  subtitle: { fontSize: 16, color: '#94a3b8', marginTop: 4 },
  calendarContainer: { height: 95, marginBottom: 10 },
  calendarScroll: { paddingHorizontal: 16, alignItems: 'center' },
  dateBox: { width: 65, height: 75, borderRadius: 16, justifyContent: 'center', alignItems: 'center', marginHorizontal: 6, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  dateBoxSelected: { borderColor: 'rgba(236, 72, 153, 0.5)', shadowColor: '#ec4899', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 6 },
  dayName: { color: '#94a3b8', fontSize: 13, fontWeight: '500', marginBottom: 4 },
  dayNum: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  textSelected: { color: '#fff' },
  menuContainer: { padding: 24, paddingBottom: 100 },
  menuCard: { padding: 24, borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  menuHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  menuDateText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  badge: { backgroundColor: 'rgba(99, 102, 241, 0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  badgeText: { color: '#818cf8', fontWeight: 'bold', fontSize: 14 },
  divider: { height: 1, backgroundColor: 'rgba(255,255,255,0.1)', marginBottom: 20 },
  foodRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  foodDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ec4899', marginRight: 16 },
  foodText: { fontSize: 18, color: '#f8fafc', fontWeight: '500' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', padding: 40, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.05)', marginTop: 20 },
  emptyTitle: { fontSize: 20, color: '#f8fafc', fontWeight: 'bold', marginBottom: 12 },
  emptyText: { fontSize: 15, color: '#94a3b8', textAlign: 'center', lineHeight: 22 }
});
