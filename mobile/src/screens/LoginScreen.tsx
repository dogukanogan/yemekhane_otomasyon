import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useAuth } from '../context/AuthContext';
import api, { setAuthToken } from '../api/axios';

export default function LoginScreen() {
  const [email, setEmail] = useState('ogrenci@cankaya.edu.tr');
  const [password, setPassword] = useState('123456');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleLogin = async () => {
    if (!email || !password) {
      setError('Lütfen tüm alanları doldurun');
      return;
    }
    setLoading(true);
    setError('');

    try {
      const { data } = await api.post('/auth/login', { email, password });
      const { token, user } = data.data;

      if (user.role === 'ADMIN') {
         setError('Yöneticiler web panelini kullanmalıdır.');
         setLoading(false);
         return;
      }
      setAuthToken(token);
      login(token, user);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Giriş başarısız. Lütfen bilgilerinizi kontrol edin.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <LinearGradient colors={['#1e1b4b', '#0f111a']} style={styles.container}>
      <View style={styles.card}>
        <View style={styles.logoPlaceholder}>
          <Text style={styles.logoText}>ÇÜ</Text>
        </View>
        <Text style={styles.title}>Akıllı Yemekhane</Text>
        <Text style={styles.subtitle}>Öğrenci Portalı Girişi</Text>

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <TextInput
          style={styles.input}
          placeholder="E-posta Adresi"
          placeholderTextColor="#64748b"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <TextInput
          style={styles.input}
          placeholder="Şifre"
          placeholderTextColor="#64748b"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity onPress={handleLogin} disabled={loading} activeOpacity={0.8}>
          <LinearGradient colors={['#6366f1', '#ec4899']} start={{x: 0, y: 0}} end={{x: 1, y: 0}} style={styles.button}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Giriş Yap</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 24 },
  card: { backgroundColor: 'rgba(255,255,255,0.03)', padding: 32, borderRadius: 32, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', shadowColor: '#000', shadowOffset: { width: 0, height: 20 }, shadowOpacity: 0.5, shadowRadius: 30, elevation: 15 },
  logoPlaceholder: { width: 72, height: 72, borderRadius: 24, backgroundColor: 'rgba(99, 102, 241, 0.15)', borderWidth: 1, borderColor: 'rgba(99,102,241,0.4)', alignSelf: 'center', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  logoText: { color: '#6366f1', fontSize: 28, fontWeight: '900' },
  title: { fontSize: 26, fontWeight: '800', color: '#f8fafc', textAlign: 'center', marginBottom: 6 },
  subtitle: { fontSize: 15, color: '#94a3b8', textAlign: 'center', marginBottom: 32 },
  input: { backgroundColor: 'rgba(0,0,0,0.3)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 16, padding: 18, color: '#f8fafc', fontSize: 16, marginBottom: 16 },
  button: { padding: 18, borderRadius: 16, alignItems: 'center', marginTop: 12, shadowColor: '#ec4899', shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 15, elevation: 8 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold', letterSpacing: 0.5 },
  error: { color: '#fca5a5', textAlign: 'center', marginBottom: 20, backgroundColor: 'rgba(239,68,68,0.15)', overflow: 'hidden', padding: 12, borderRadius: 12 }
});
