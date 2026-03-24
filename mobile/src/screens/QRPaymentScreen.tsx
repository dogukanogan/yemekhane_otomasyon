import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import QRCode from 'react-native-qrcode-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';

export default function QRPaymentScreen() {
  const { user } = useAuth();
  const [timestamp, setTimestamp] = useState(Date.now());

  useEffect(() => {
    // Güvenlik: Eski ekran görüntüsü alınarak (Replay Attack) başkasının bakiyesini 
    // harcamayı engellemek için QR kod saniyede bir gizlice yenilenir.
    const interval = setInterval(() => {
      setTimestamp(Date.now());
    }, 15000); // 15 Saniyede bir QR kod içeriğini tazele
    
    return () => clearInterval(interval);
  }, []);

  if (!user) return null;
  const qrValue = JSON.stringify({ userId: user.id, timestamp });

  return (
    <LinearGradient colors={['#1e1b4b', '#0f111a']} style={styles.container}>
      <Text style={styles.title}>Geçiş QR Kodunuz</Text>
      <Text style={styles.instructions}>
        Yemekhane turnikesindeki cihaz bu ekranı okuyacak. (Kod her 15 saniyede bir güvenlik sebebiyle yenilenir).
      </Text>
      
      <LinearGradient colors={['#ec4899', '#6366f1']} start={{x: 0, y: 0}} end={{x: 1, y: 1}} style={styles.qrBorder}>
        <View style={styles.qrContainer}>
          <QRCode
            value={qrValue}
            size={220}
            color="#0f111a"
            backgroundColor="#fff"
          />
        </View>
      </LinearGradient>
      
      <Text style={styles.warning}>
        Karekod size özeldir, ekran görüntüsü çalışmaz!
      </Text>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  title: { color: '#f8fafc', fontSize: 26, fontWeight: 'bold', marginBottom: 12, textShadowColor: 'rgba(99, 102, 241, 0.5)', textShadowOffset: { width: 0, height: 2 }, textShadowRadius: 10 },
  instructions: { color: '#94a3b8', fontSize: 16, textAlign: 'center', marginBottom: 40, lineHeight: 24, paddingHorizontal: 10 },
  qrBorder: { padding: 4, borderRadius: 28, marginBottom: 40, shadowColor: '#ec4899', shadowOffset: { width: 0, height: 10 }, shadowOpacity: 0.3, shadowRadius: 20, elevation: 10 },
  qrContainer: { padding: 24, backgroundColor: '#fff', borderRadius: 24 },
  warning: { color: '#fca5a5', fontSize: 14, textAlign: 'center', backgroundColor: 'rgba(239, 68, 68, 0.15)', overflow: 'hidden', padding: 14, borderRadius: 12, borderWidth: 1, borderColor: 'rgba(239, 68, 68, 0.3)', fontWeight: 'bold' }
});
