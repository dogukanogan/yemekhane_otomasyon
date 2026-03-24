import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Plus, Trash2, Edit, X, Save, Calculator } from 'lucide-react';

export default function MenuManager() {
  const [menus, setMenus] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [date, setDate] = useState('');
  const [foodItems, setFoodItems] = useState<{name: string, cal: string}[]>([]);

  useEffect(() => {
    fetchMenus();
  }, []);

  const fetchMenus = async () => {
    try {
      const { data } = await api.get('/menu');
      const sorted = data.data.sort((a:any, b:any) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setMenus(sorted);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const deleteMenu = async (id: string) => {
    if (!window.confirm('Bu menüyü silmek istediğinize emin misiniz?')) return;
    try {
      await api.delete(`/menu/${id}`);
      fetchMenus();
    } catch (e) {
      alert('Silme işlemi başarısız');
    }
  };

  const openAddModal = () => {
    setEditingId(null);
    setDate(new Date().toISOString().split('T')[0]);
    // Varsayılan olarak 5 adet boş satır oluştur
    setFoodItems(Array(5).fill({ name: '', cal: '' }));
    setIsModalOpen(true);
  };

  const openEditModal = (menu: any) => {
    setEditingId(menu.id);
    setDate(new Date(menu.date).toISOString().split('T')[0]);
    
    // Kayıtlı formatı (Örn: "Mercimek Çorba (150 kcal)") parçalayarak kutulara doldur
    const parsedItems = menu.items.map((str: string) => {
      const match = str.match(/(.+)\s\((\d+)\skcal\)/);
      if (match) {
        return { name: match[1].trim(), cal: match[2] };
      }
      return { name: str, cal: '' };
    });
    
    // Eğer 5'ten az yemek varsa boş kutular ekle ki her zaman 5 satır görelim
    while (parsedItems.length < 5) {
      parsedItems.push({ name: '', cal: '' });
    }
    
    setFoodItems(parsedItems);
    setIsModalOpen(true);
  };

  const updateFoodItem = (index: number, field: 'name'|'cal', value: string) => {
    const newItems = [...foodItems];
    newItems[index] = { ...newItems[index], [field]: value };
    setFoodItems(newItems);
  };

  const removeFoodRow = (index: number) => {
    const newItems = [...foodItems];
    newItems.splice(index, 1);
    setFoodItems(newItems);
  };

  const saveMenu = async (e: React.FormEvent) => {
    e.preventDefault();
    
    let totalCalories = 0;
    const finalItems: string[] = [];
    
    // Kutuları birleştirip veritabanı formatına (String dizi) çevirme
    foodItems.forEach(item => {
      const n = item.name.trim();
      const c = item.cal.trim();
      if (n) {
        if (c) {
          finalItems.push(`${n} (${c} kcal)`);
          totalCalories += parseInt(c) || 0;
        } else {
          finalItems.push(n);
        }
      }
    });

    if (finalItems.length === 0) {
      alert("Lütfen en az 1 adet yemek adı girin.");
      return;
    }

    const payload = {
      date,
      items: finalItems,
      calories: totalCalories
    };

    try {
      if (editingId) {
        await api.put(`/menu/${editingId}`, payload);
      } else {
        await api.post('/menu', payload);
      }
      setIsModalOpen(false);
      fetchMenus();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Kayıt Başarısız');
    }
  };

  const computedTotalCal = foodItems.reduce((acc, curr) => acc + (parseInt(curr.cal) || 0), 0);

  return (
    <div>
      <div style={{ display: 'flex', justifyItems: 'space-between', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <div>
          <h1>Menü Yönetimi</h1>
          <p className="text-muted">Günlük yemek menülerini pratik kutucuklarla ekleyin</p>
        </div>
        <button className="btn btn-primary" onClick={openAddModal}>
          <Plus size={20} /> Yeni Menü Ekle
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
        {loading ? <p>Yükleniyor...</p> : menus.map((menu: any) => (
          <div key={menu.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '16px' }}>
            <div>
              <h3 style={{ margin: 0, marginBottom: '12px', color: '#f8fafc', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '8px' }}>
                {new Date(menu.date).toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </h3>
              <p className="text-muted" style={{ margin: 0, fontSize: '1.05rem', lineHeight: '1.5' }}>{menu.items.join(', ')}</p>
              <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '1rem', color: 'var(--primary)', fontWeight: 'bold' }}>
                  {menu.calories} Toplam Kalori
                </span>
                
                {menu._count?.ratings > 0 ? (
                  <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#FBBF24', fontSize: '0.95rem', fontWeight: 'bold' }}>
                    <div style={{ display: 'flex', gap: '2px' }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg 
                          key={star} 
                          width="16" height="16" 
                          fill={star <= Math.round(menu._avg?.ratings?.score || 0) ? "currentColor" : "none"} 
                          stroke="currentColor" 
                          strokeWidth={star <= Math.round(menu._avg?.ratings?.score || 0) ? "0" : "2"}
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/>
                        </svg>
                      ))}
                    </div>
                    {menu._avg?.ratings?.score?.toFixed(1)} 
                    <span style={{color: '#94a3b8', fontSize: '0.8rem', fontWeight: 'normal', marginLeft: '2px'}}>({menu._count.ratings} oy)</span>
                  </span>
                ) : (
                  <span style={{ color: '#94a3b8', fontSize: '0.85rem' }}>Değerlendirme yok</span>
                )}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: 'auto' }}>
              <button 
                className="btn" 
                style={{ flex: 1, background: 'rgba(255,255,255,0.05)', color: 'white' }}
                onClick={() => openEditModal(menu)}
              >
                <Edit size={16} /> Düzenle
              </button>
              <button className="btn btn-danger" style={{ flex: 1 }} onClick={() => deleteMenu(menu.id)}>
                <Trash2 size={16} /> Sil
              </button>
            </div>
          </div>
        ))}
        {!loading && menus.length === 0 && (
          <div className="glass-card" style={{ textAlign: 'center', padding: '40px' }}>
            <p className="text-muted">Sistemde hiç menü kaydı bulunamadı.</p>
          </div>
        )}
      </div>

      {/* Modal - Ekrana Tam Oturtulmuş ve Kendi İçinde Scroll Olacak Şekilde Yapılandırıldı */}
      {isModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
          backgroundColor: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          zIndex: 99999
        }}>
          <div className="glass-card" style={{ 
            width: '90%', maxWidth: '600px', padding: '32px', position: 'relative',
            maxHeight: '90vh', overflowY: 'auto' // Cihaz ekranına sığmazsa kendi içinde kaydırılabilir (Scroll)
          }}>
            <button 
              onClick={() => setIsModalOpen(false)}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
            >
              <X size={28} />
            </button>
            
            <h2 style={{ marginTop: 0, marginBottom: '8px' }}>{editingId ? 'Menüyü Düzenle' : 'Yeni Menü Ekle'}</h2>
            <p className="text-muted" style={{ marginBottom: '24px' }}>Yemekleri ve kalorilerini ayrı ayrı kutulara girebilirsiniz.</p>
            
            <form onSubmit={saveMenu} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', color: '#cbd5e1', fontWeight: 'bold' }}>Tarih</label>
                <input 
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  style={{ width: '100%', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', fontSize: '1.1rem' }}
                  required
                />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '12px', color: '#cbd5e1', fontWeight: 'bold' }}>Yemek Listesi</label>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {foodItems.map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                      <input 
                        type="text"
                        value={item.name}
                        onChange={e => updateFoodItem(idx, 'name', e.target.value)}
                        placeholder={`${idx + 1}. Yemek Adı`}
                        style={{ flex: 1, padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                      />
                      <input 
                        type="number"
                        value={item.cal}
                        onChange={e => updateFoodItem(idx, 'cal', e.target.value)}
                        placeholder="Kalori (Opsiyonel)"
                        style={{ width: '180px', padding: '12px', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                      />
                      {foodItems.length > 1 && (
                        <button 
                          type="button" 
                          onClick={() => removeFoodRow(idx)}
                          style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', borderRadius: '8px', padding: '12px', color: 'var(--danger)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                          title="Bu satırı sil"
                        >
                          <Trash2 size={18} />
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                
                <button 
                  type="button" 
                  onClick={() => setFoodItems([...foodItems, { name: '', cal: '' }])}
                  className="btn" 
                  style={{ background: 'transparent', color: 'var(--primary)', border: '1px dashed var(--primary)', marginTop: '16px', width: '100%', justifyContent: 'center' }}
                >
                  <Plus size={18} /> Daha Fazla Yemek Ekle
                </button>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(99, 102, 241, 0.1)', padding: '16px', borderRadius: '12px', marginTop: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--primary)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <Calculator size={20} />
                  Sistemin Hesapladığı Toplam Kalori:
                </div>
                <div style={{ fontSize: '1.6rem', fontWeight: 'bold', color: 'white' }}>
                  {computedTotalCal} <span style={{ fontSize: '1rem', color: '#94a3b8' }}>kcal</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', justifyContent: 'center', padding: '16px', fontSize: '1.2rem' }}>
                <Save size={24} /> {editingId ? 'Değişiklikleri Güncelle' : 'Menüyü Sisteme Kaydet'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
