import React, { useEffect, useState, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import api from '../api/axios';
import { ScanFace, CheckCircle2, AlertCircle } from 'lucide-react';

export default function Turnstile() {
  const [scanResult, setScanResult] = useState<any>(null);
  const [error, setError] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  
  // Asenkron state beklemesi yapmamak ve saniyede 10 kere okumayı anında kesmek için Ref kullanıyoruz
  const isProcessingRef = useRef<boolean>(false);
  const scannerRef = useRef<Html5QrcodeScanner | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      scannerRef.current = new Html5QrcodeScanner(
        "reader",
        { fps: 5, qrbox: { width: 250, height: 250 } },
        false
      );
      scannerRef.current.render(onScanSuccess, () => {});
    }, 500);

    return () => {
      clearTimeout(timer);
      if (scannerRef.current) {
        scannerRef.current.clear().catch(console.error);
      }
    };
  }, []);

  const onScanSuccess = async (decodedText: string) => {
    if (isProcessingRef.current) return;
    
    isProcessingRef.current = true;
    setLoading(true);
    setError('');
    setScanResult(null);

    // Kamerayı duraklat (destekleniyorsa)
    if (scannerRef.current && typeof scannerRef.current.pause === 'function') {
      try { scannerRef.current.pause(true); } catch(e) {}
    }

    try {
      const parsed = JSON.parse(decodedText);
      const userId = parsed.userId;
      const timestamp = parsed.timestamp;

      if (!userId) throw new Error("Geçersiz QR formatı");

      const res = await api.post('/payment/machine-scan', { userId, timestamp });
      setScanResult(res.data);
      
    } catch (err: any) {
      setError(err.response?.data?.message || err.message || "Okuma başarısız");
    } finally {
      // İşlem bitince 3 saniye daha bekle, sonra yeniden okutmaya aç (ard arda çekmesini engeller)
      setTimeout(() => {
        setScanResult(null);
        setError('');
        setLoading(false);
        isProcessingRef.current = false;
        
        // Kamerayı tekrar başlat
        if (scannerRef.current && typeof scannerRef.current.resume === 'function') {
          try { scannerRef.current.resume(); } catch(e) {}
        }
      }, 3000);
    }
  };

  return (
    <div className="fadeIn">
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
        <ScanFace size={32} color="var(--primary)" />
        <div>
          <h1>Turnike Simülasyonu</h1>
          <p className="text-muted">Öğrenci uygulamasındaki QR kodu kameraya gösterin</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '32px', alignItems: 'start' }}>
        {/* Kullanıcının Kamerası / QR Okuyucu */}
        <div className="glass-card" style={{ padding: '16px' }}>
          <div id="reader" style={{ width: '100%', minHeight: '300px', backgroundColor: 'rgba(0,0,0,0.2)', borderRadius: '12px', overflow: 'hidden', border: loading ? '2px solid var(--primary)' : '2px solid transparent' }}></div>
          {loading && <p style={{ textAlign: 'center', marginTop: '16px', color: 'var(--primary)', fontWeight: 'bold' }}>İşleniyor, Lütfen Bekleyin...</p>}
        </div>

        {/* Sonuç Gösterimi */}
        <div>
          {scanResult && (
            <div className="glass-card" style={{ backgroundColor: 'rgba(16, 185, 129, 0.1)', borderColor: 'rgba(16, 185, 129, 0.3)', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', color: 'var(--success)' }}>
                <CheckCircle2 size={36} />
                <h2 style={{ margin: 0, color: 'var(--success)', fontSize: '2rem' }}>Geçiş Onaylandı</h2>
              </div>
              
              <div style={{ fontSize: '1.2rem', marginBottom: '12px' }}>
                <strong style={{ color: 'white' }}>Öğrenci Adı:</strong> <span style={{ color: 'var(--text-muted)'}}>{scanResult.data?.studentName}</span>
              </div>
              <div style={{ fontSize: '1.2rem', marginBottom: '12px' }}>
                <strong style={{ color: 'white' }}>Düşülen Tutar:</strong> <span style={{ color: 'var(--text-muted)'}}>₺50.00</span>
              </div>
              <div style={{ fontSize: '1.4rem' }}>
                <strong style={{ color: 'white' }}>Kalan Bakiye:</strong> <span style={{ color: 'var(--success)', fontWeight: 'bold' }}>₺{scanResult.data?.remainingBalance?.toFixed(2)}</span>
              </div>
            </div>
          )}

          {error && (
            <div className="glass-card" style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)', borderColor: 'rgba(239, 68, 68, 0.3)', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '16px', color: 'var(--danger)' }}>
                <AlertCircle size={36} />
                <h2 style={{ margin: 0, color: 'var(--danger)', fontSize: '2rem' }}>Geçiş Reddedildi</h2>
              </div>
              <p style={{ margin: 0, fontSize: '1.2rem', color: 'white' }}>{error}</p>
            </div>
          )}

          {!scanResult && !error && (
            <div className="glass-card" style={{ textAlign: 'center', padding: '60px 40px' }}>
              <ScanFace size={48} color="var(--text-muted)" style={{ marginBottom: '16px', opacity: 0.5 }} />
              <p className="text-muted" style={{ fontSize: '1.1rem' }}>Sistem hazır. Lütfen okuyucuya bir QR kod yaklaştırınız.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
