import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, TouchableOpacity, Modal, TextInput, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

export default function HomeScreen() {
  const { user } = useAuth();
  const [occupancy, setOccupancy] = useState(0);
  const [menu, setMenu] = useState<any>(null);
  const [refreshing, setRefreshing] = useState(false);

  const [ratingData, setRatingData] = useState<{ average: number; total: number; myRate: number | null }>({ average: 0, total: 0, myRate: null });
  const [submittingRating, setSubmittingRating] = useState(false);
  const [localScore, setLocalScore] = useState<number>(0);

  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);
  const [suggestionText, setSuggestionText] = useState('');
  const [submittingSuggestion, setSubmittingSuggestion] = useState(false);
  const [suggestionSent, setSuggestionSent] = useState(false);
  const slideAnim = useRef(new Animated.Value(600)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (isSuggestionOpen) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.spring(slideAnim, {
          toValue: 0,
          tension: 65,
          friction: 10,
          useNativeDriver: true,
        })
      ]).start();
    }
  }, [isSuggestionOpen]);

  const closeModal = () => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 250,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 600,
        duration: 250,
        useNativeDriver: true,
      })
    ]).start(() => {
      setIsSuggestionOpen(false);
      setTimeout(() => setSuggestionSent(false), 300);
      setSuggestionText('');
    });
  };

  const fetchData = async () => {
    try {
      const occRes = await api.get('/occupancy');
      setOccupancy(occRes.data.data.percentage);

      const today = new Date().toISOString().split('T')[0];
      const menuRes = await api.get(`/menu?startDate=${today}&endDate=${today}`);
      if (menuRes.data.data.length > 0) {
        const currentMenu = menuRes.data.data[0];
        setMenu(currentMenu);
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
    } catch (e) {
      console.log('Veri çekilemedi:', e);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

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

  const submitSuggestion = async () => {
    if (suggestionText.length < 5) {
      alert('Lütfen açıklayıcı bir mesaj yazın. (En az 5 karakter)');
      return;
    }
    setSubmittingSuggestion(true);
    
    try {
      await api.post('/suggestion', { text: suggestionText });
      setSuggestionSent(true);
    } catch (e: any) {
      alert(e.response?.data?.message || 'Bağlantı hatası, gönderilemedi.');
    } finally {
      setSubmittingSuggestion(false);
    }
  };

  return (
    <LinearGradient colors={['#1e1b4b', '#0f111a']} style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#ec4899" />}
      >
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <View style={styles.header}>
            <Text style={styles.greeting}>Merhaba, {user?.name}</Text>
            <Text style={styles.balanceLabel}>Mevcut Bakiyeniz</Text>
            <Text style={styles.balanceAmount}>₺{user?.balance?.toFixed(2)}</Text>
          </View>
          <TouchableOpacity 
            style={{ padding: 12, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 12, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', marginTop: 24 }}
            onPress={() => setIsSuggestionOpen(true)}
          >
            <Ionicons name="chatbubble-ellipses-outline" size={24} color="#f8fafc" />
          </TouchableOpacity>
        </View>

        <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.card}>
          <Text style={styles.cardTitle}>Yemekhane Doluluk Durumu</Text>
          <View style={styles.progressBg}>
            <LinearGradient 
              start={{x: 0, y: 0}} end={{x: 1, y: 0}} 
              colors={occupancy > 80 ? ['#f43f5e', '#ef4444'] : occupancy > 50 ? ['#f59e0b', '#fbbf24'] : ['#10b981', '#34d399']} 
              style={[styles.progressFill, { width: `${occupancy}%` }]} 
            />
          </View>
          <Text style={styles.occupancyText}>%{occupancy}</Text>
        </LinearGradient>

        <LinearGradient colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']} style={styles.card}>
          <Text style={styles.cardTitle}>Bugünün Menüsü</Text>
          {menu ? (
            <View>
              {menu.items.map((item: string, i: number) => (
                <View key={i} style={styles.menuItemContainer}>
                  <View style={styles.menuDot} />
                  <Text style={styles.menuItem}>{item}</Text>
                </View>
              ))}
              <Text style={styles.calories}>{menu.calories} Kalori</Text>

              <View style={{ marginTop: 20, paddingTop: 20, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)', alignItems: 'center' }}>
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
                    <Text style={{ color: '#fff', fontSize: 16, fontWeight: 'bold', marginBottom: 12 }}>
                      Yemeği Nasıl Buldunuz?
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
                              size={36} 
                              color={isActive ? "#FBBF24" : "rgba(255,255,255,0.3)"} 
                            />
                          </TouchableOpacity>
                        );
                      })}
                    </View>

                    {localScore > 0 && (
                      <TouchableOpacity
                        style={{ backgroundColor: '#ec4899', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12, marginBottom: 16, opacity: submittingRating ? 0.7 : 1 }}
                        onPress={submitRating}
                        disabled={submittingRating}
                      >
                        <Text style={{ color: '#fff', fontWeight: 'bold', fontSize: 16 }}>
                          {submittingRating ? 'Gönderiliyor...' : 'Gönder'}
                        </Text>
                      </TouchableOpacity>
                    )}

                    {ratingData.total > 0 ? (
                      <Text style={{ color: '#94a3b8', fontSize: 13 }}>
                        {ratingData.average.toFixed(1)} / 5 Ortalama ({ratingData.total} oy)
                      </Text>
                    ) : (
                      <Text style={{ color: '#94a3b8', fontSize: 13 }}>İlk oyu sen ver!</Text>
                    )}
                  </>
                )}
              </View>

            </View>
          ) : (
            <View style={{ alignItems: 'center', padding: 20, backgroundColor: 'rgba(255,255,255,0.02)', borderRadius: 16 }}>
              <Text style={{ color: '#f8fafc', fontSize: 18, fontWeight: 'bold', marginBottom: 8 }}>🍽️ Bugün Servis Yok</Text>
              <Text style={{ color: '#94a3b8', textAlign: 'center', lineHeight: 22 }}>Hafta sonu veya resmî tatil olması sebebiyle bugün yemekhanemiz kapalıdır.</Text>
            </View>
          )}
        </LinearGradient>
      </ScrollView>

      {/* Şikayet ve Öneri Modal */}
      <Modal visible={isSuggestionOpen} transparent animationType="none">
        <View style={styles.modalOverlay}>
          <Animated.View style={[StyleSheet.absoluteFill, { opacity: fadeAnim }]}>
            <BlurView intensity={30} tint="dark" style={StyleSheet.absoluteFill} />
          </Animated.View>
          
          <Animated.View style={[{ width: '100%' }, { transform: [{ translateY: slideAnim }] }]}>
            <LinearGradient colors={['#1e2130', '#0f111a']} style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitle}>Şikayet / Öneri Kutusu</Text>
                <TouchableOpacity onPress={closeModal}>
                  <Ionicons name="close" size={28} color="#94a3b8" />
                </TouchableOpacity>
              </View>
              
              {suggestionSent ? (
                <View style={{ alignItems: 'center', paddingVertical: 32 }}>
                  <Ionicons name="checkmark-circle" size={64} color="#10b981" />
                  <Text style={{ color: '#fff', fontSize: 20, fontWeight: 'bold', marginTop: 16, textAlign: 'center' }}>
                    Geri Bildiriminiz İletildi!
                  </Text>
                  <Text style={{ color: '#94a3b8', fontSize: 15, marginTop: 12, textAlign: 'center', lineHeight: 22 }}>
                    Teşekkürler, yazdıklarınız yönetim tarafından en kısa sürede dikkate alınacaktır.
                  </Text>
                  <TouchableOpacity 
                    style={{ backgroundColor: 'rgba(255,255,255,0.05)', paddingHorizontal: 32, paddingVertical: 12, borderRadius: 12, marginTop: 24, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' }}
                    onPress={closeModal}
                  >
                    <Text style={{ color: '#fff', fontWeight: 'bold' }}>Kapat</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <>
                  <Text style={styles.modalDesc}>Yemekhane sistemi, yemekler veya diğer konulardaki tüm düşüncelerinizi yönetime iletebilirsiniz.</Text>
                  
                  <TextInput 
                    style={styles.textInput}
                    placeholder="Düşüncelerinizi buraya yazın..."
                    placeholderTextColor="#64748b"
                    multiline
                    textAlignVertical="top"
                    value={suggestionText}
                    onChangeText={setSuggestionText}
                  />

                  <TouchableOpacity 
                    style={[styles.submitBtn, submittingSuggestion && { opacity: 0.7 }]}
                    onPress={submitSuggestion}
                    disabled={submittingSuggestion}
                  >
                    <Text style={styles.submitBtnText}>{submittingSuggestion ? 'Gönderiliyor...' : 'Yönetime İlet'}</Text>
                  </TouchableOpacity>
                </>
              )}
            </LinearGradient>
          </Animated.View>
        </View>
      </Modal>

    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scrollContent: { padding: 24, paddingBottom: 40 },
  header: { marginBottom: 32, marginTop: 24 },
  greeting: { fontSize: 28, color: '#f8fafc', fontWeight: 'bold', marginBottom: 8 },
  balanceLabel: { fontSize: 15, color: '#94a3b8', marginTop: 16 },
  balanceAmount: { fontSize: 42, color: '#10b981', fontWeight: 'bold', textShadowColor: 'rgba(16, 185, 129, 0.4)', textShadowOffset: { width: 0, height: 4 }, textShadowRadius: 15 },
  card: { padding: 24, borderRadius: 24, marginBottom: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)' },
  cardTitle: { fontSize: 18, color: '#fff', fontWeight: '600', marginBottom: 20 },
  progressBg: { height: 14, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 7, overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: 7 },
  occupancyText: { color: '#f8fafc', textAlign: 'right', marginTop: 10, fontWeight: 'bold', fontSize: 16 },
  menuItemContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  menuDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#ec4899', marginRight: 12 },
  menuItem: { color: '#f8fafc', fontSize: 17, fontWeight: '500' },
  calories: { color: '#6366f1', marginTop: 16, fontWeight: 'bold', fontSize: 16, textAlign: 'center', padding: 12, backgroundColor: 'rgba(99, 102, 241, 0.1)', borderRadius: 12 },
  modalOverlay: { flex: 1, justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 24, paddingBottom: 40, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: '#fff' },
  modalDesc: { color: '#94a3b8', fontSize: 14, lineHeight: 20, marginBottom: 20 },
  textInput: { height: 150, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 16, padding: 16, color: '#fff', fontSize: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  submitBtn: { backgroundColor: '#6366f1', padding: 16, borderRadius: 16, alignItems: 'center', marginTop: 24, shadowColor: '#6366f1', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 10, elevation: 5 },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: 'bold' }
});
