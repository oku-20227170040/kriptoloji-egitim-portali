// src/components/RbgViewer.jsx
import { useState, useEffect } from 'react';

export default function RbgViewer() {
  const [calisiyor, setCalisiyor] = useState(false);
  const [hiz, setHiz] = useState(50); // Hız yüzdesi (1 ile 100 arası)
  const [bitler, setBitler] = useState([]);

  // Bit üretme motoru (Slider hızına göre çalışır)
  useEffect(() => {
    let interval;
    if (calisiyor) {
      // Hız 100 ise 10ms (çok hızlı), Hız 1 ise 1000ms (çok yavaş)
      const gercekHizMs = 1010 - (hiz * 10);

      interval = setInterval(() => {
        // Rastgele 1 veya 0 üret (ileride backend'den gerçek üretim verisi gelebilir)
        const yeniBit = Math.random() > 0.5 ? '1' : '0';
        setBitler((eskiBitler) => {
          const yeniDizi = [...eskiBitler, yeniBit];
          // Ekranda binlerce bit birikip tarayıcıyı çökertmesin diye sadece son 250 biti ekranda tutuyoruz
          if (yeniDizi.length > 250) return yeniDizi.slice(yeniDizi.length - 250);
          return yeniDizi;
        });
      }, gercekHizMs);
    }
    return () => clearInterval(interval);
  }, [calisiyor, hiz]);

  const temizle = () => setBitler([]);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#fff' }}>Rastgele Bit Üreteci (RBG) Modülü</h2>
      <p style={{ color: '#ccc', marginBottom: '30px' }}>
        Kriptografik anahtarlar için kullanılan sözde rastgele sayı (CSPRNG) simülasyonu. Hızı ayarlayarak bit üretimini canlı izleyin.
      </p>

      {/* Kontrol Paneli */}
      <div style={{ backgroundColor: '#1e1e1e', padding: '25px', borderRadius: '8px', border: '1px solid #444', marginBottom: '20px' }}>
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-end' }}>
          
          {/* Hız Ayar Çubuğu */}
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', color: '#61dafb', marginBottom: '10px', fontWeight: 'bold' }}>
              Üretim Hızı (Frekans): {hiz}%
            </label>
            <input 
              type="range" min="1" max="100" value={hiz} 
              onChange={(e) => setHiz(e.target.value)}
              style={{ width: '100%', cursor: 'pointer' }}
            />
          </div>
          
          {/* Butonlar */}
          <button onClick={() => setCalisiyor(!calisiyor)} 
            style={{ padding: '12px 25px', backgroundColor: calisiyor ? '#e50914' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer', width: '130px' }}>
            {calisiyor ? 'Durdur ⏹' : 'Başlat ▶'}
          </button>
          
          <button onClick={temizle}
            style={{ padding: '12px 25px', backgroundColor: '#555', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
            Temizle 🗑
          </button>
        </div>
      </div>

      {/* Matrix / Terminal Ekranı */}
      <div style={{ backgroundColor: '#000', padding: '20px', borderRadius: '8px', border: '2px solid #00ff00', minHeight: '250px', position: 'relative', overflow: 'hidden', boxShadow: '0 0 15px rgba(0, 255, 0, 0.2)' }}>
        
        {bitler.length === 0 && !calisiyor && (
          <div style={{ color: '#004400', position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', fontFamily: 'monospace', fontSize: '18px' }}>
            &gt; Simülasyon başlatılmayı bekliyor...
          </div>
        )}

        <div style={{ color: '#00ff00', fontFamily: 'monospace', fontSize: '26px', lineHeight: '1.6', wordBreak: 'break-all' }}>
          {bitler.map((bit, index) => (
            // Son eklenen bitler daha parlak, eskiler daha soluk görünsün (Matrix efekti)
            <span key={index} style={{ opacity: index > bitler.length - 20 ? 1 : 0.5, transition: 'opacity 0.2s' }}>
              {bit} 
            </span>
          ))}
          {/* Yanıp sönen terminal imleci */}
          {calisiyor && <span style={{ animation: 'blink 1s step-end infinite' }}>_</span>}
        </div>
      </div>
      
      {/* İmleç animasyonu için CSS */}
      <style>{`@keyframes blink { 50% { opacity: 0; } }`}</style>
    </div>
  );
}