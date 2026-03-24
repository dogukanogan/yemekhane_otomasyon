import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { MessageSquare, Trash2, Calendar, User } from 'lucide-react';

export default function Suggestions() {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchSuggestions = async () => {
    try {
      const res = await api.get('/suggestion');
      setSuggestions(res.data.data);
    } catch (error) {
      console.error('Mesajlar çekilemedi', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuggestions();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('Bu mesajı silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/suggestion/${id}`);
      fetchSuggestions();
    } catch (e) {
      alert('Mesaj silinemedi');
    }
  };

  if (loading) return <div style={{ padding: '40px', color: '#94a3b8' }}>Yükleniyor...</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
        <div>
          <h1>Gelen Kutusu</h1>
          <p className="text-muted">Öğrencilerden gelen anlık şikayet ve öneriler</p>
        </div>
        <div style={{ background: 'rgba(99, 102, 241, 0.1)', padding: '12px 24px', borderRadius: '12px', color: 'var(--primary)', fontWeight: 'bold' }}>
          Toplam {suggestions.length} Mesaj
        </div>
      </div>

      {suggestions.length === 0 ? (
        <div className="glass-card" style={{ padding: '40px', textAlign: 'center' }}>
          <MessageSquare size={48} color="var(--border-color)" style={{ marginBottom: '16px' }} />
          <h3 style={{ margin: 0 }}>Gelen Kutusu Boş</h3>
          <p className="text-muted" style={{ marginTop: '8px' }}>Şu an için öğrencilerden gelen bir bildirim bulunmuyor.</p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '20px' }}>
          {suggestions.map((msg) => (
            <div key={msg.id} className="glass-card" style={{ padding: '24px', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ background: 'rgba(236, 72, 153, 0.1)', padding: '10px', borderRadius: '10px', color: 'var(--accent)' }}>
                    <User size={20} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{msg.user.name}</div>
                    <div className="text-muted" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Calendar size={14} /> 
                      {new Date(msg.createdAt).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleDelete(msg.id)}
                  style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: 'none', padding: '10px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseOver={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)'}
                  onMouseOut={(e) => e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)'}
                >
                  <Trash2 size={18} />
                </button>
              </div>

              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', lineHeight: 1.6 }}>
                {msg.text}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
