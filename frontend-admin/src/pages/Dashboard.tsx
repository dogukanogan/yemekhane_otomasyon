import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Users, CreditCard, Activity, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

export default function Dashboard() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/analytics/usage');
      setStats(data.data);
    } catch (error) {
      console.error('Stats fetch error:', error);
    }
  };

  if (!stats) return <p>Yükleniyor...</p>;

  return (
    <div>
      <h1>Panel Özeti</h1>
      <p className="text-muted" style={{ marginBottom: '32px' }}>Yemekhane sistemi genel kullanım verileri ve analitik grafikleri</p>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ padding: '20px', background: 'rgba(99, 102, 241, 0.15)', borderRadius: '16px', color: 'var(--primary)' }}>
            <Users size={36} />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Toplam Öğrenci Hesabı</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.totalStudents}</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ padding: '20px', background: 'rgba(16, 185, 129, 0.15)', borderRadius: '16px', color: 'var(--success)' }}>
            <CreditCard size={36} />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Toplam Ciro (QR)</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>₺{stats.totalRevenue.toLocaleString('tr-TR')}</div>
          </div>
        </div>

        <div className="glass-card" style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ padding: '20px', background: 'rgba(236, 72, 153, 0.15)', borderRadius: '16px', color: 'var(--accent)' }}>
            <Activity size={36} />
          </div>
          <div>
            <div className="text-muted" style={{ fontSize: '0.9rem', marginBottom: '4px' }}>Son 30 Gün İşlem</div>
            <div style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{stats.recentTransactions}</div>
          </div>
        </div>
      </div>

      {stats.chartData && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px', paddingBottom: '40px' }}>
          {/* Ciro Grafiği */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <TrendingUp size={20} color="var(--success)" /> Son 7 Gün Ciro Akışı
            </h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={stats.chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(value) => `₺${value}`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(30, 33, 48, 0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                    itemStyle={{ color: '#10b981', fontWeight: 'bold' }}
                    labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="ciro" 
                    name="Ciro" 
                    stroke="#10b981" 
                    strokeWidth={4}
                    dot={{ fill: '#10b981', r: 5, strokeWidth: 2, stroke: '#1e2130' }}
                    activeDot={{ r: 8, strokeWidth: 0 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Geçiş Grafiği */}
          <div className="glass-card" style={{ padding: '24px' }}>
            <h3 style={{ marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Users size={20} color="var(--primary)" /> Son 7 Gün Turnike Geçişleri
            </h3>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={stats.chartData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="day" stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'rgba(30, 33, 48, 0.9)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                    itemStyle={{ color: '#6366f1', fontWeight: 'bold' }}
                    labelStyle={{ color: '#94a3b8', marginBottom: '4px' }}
                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                  />
                  <Bar 
                    dataKey="gecis" 
                    name="Öğrenci Sayısı" 
                    fill="#6366f1" 
                    radius={[6, 6, 0, 0]} 
                    barSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
