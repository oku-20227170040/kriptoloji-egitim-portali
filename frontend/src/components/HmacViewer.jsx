// src/components/HmacViewer.jsx
import { useState } from 'react';

export default function HmacViewer() {
  const [mesaj, setMesaj] = useState('Merhaba Dünya');
  const [anahtar, setAnahtar] = useState('gizli_sifrem');
  const [hashSonucu, setHashSonucu] = useState(null);
  const [hesaplaniyor, setHesaplaniyor] = useState(false);

  const mockHashHesapla = () => {
    setHesaplaniyor(true);
    setHashSonucu(null);
    
    // Gerçekçi bir "hesaplanıyor" hissi vermek için 1 saniye gecikme (setTimeout) ekliyoruz
    setTimeout(() => {
      // Bu sahte (mock) bir SHA-256 çıktısıdır. Backend bitince bu veri API'den gelecek.
      setHashSonucu('a591a6d40bf420404a011733cfb7b190d62c65bf0bcda32b57b277d9ad9f146e');
      setHesaplaniyor(false);
    }, 1000);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#fff' }}>SHA-256 ve HMAC Doğrulama</h2>
      <p style={{ color: '#ccc', marginBottom: '30px' }}>
        Veri bütünlüğünü (Integrity) ve kimlik doğrulamayı (Authentication) test edin.
      </p>
      
      {/* Girdi Alanları (Form) */}
      <div style={{ backgroundColor: '#1e1e1e', padding: '25px', borderRadius: '8px', border: '1px solid #444' }}>
        
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', color: '#61dafb', marginBottom: '5px', fontWeight: 'bold' }}>Mesaj (Plaintext):</label>
          <input 
            type="text" 
            value={mesaj}
            onChange={(e) => setMesaj(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#2d2d2d', color: '#fff', fontSize: '16px' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', color: '#ff9900', marginBottom: '5px', fontWeight: 'bold' }}>Gizli Anahtar (Secret Key - HMAC için):</label>
          <input 
            type="text" 
            value={anahtar}
            onChange={(e) => setAnahtar(e.target.value)}
            style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#2d2d2d', color: '#fff', fontSize: '16px' }}
          />
        </div>

        <button 
          onClick={mockHashHesapla}
          disabled={hesaplaniyor}
          style={{ width: '100%', padding: '12px', backgroundColor: hesaplaniyor ? '#555' : '#28a745', color: 'white', border: 'none', borderRadius: '4px', fontSize: '16px', fontWeight: 'bold', cursor: hesaplaniyor ? 'wait' : 'pointer' }}
        >
          {hesaplaniyor ? 'Hash Hesaplanıyor...' : 'HMAC (SHA-256) Üret'}
        </button>
      </div>

      {/* Sonuç Alanı */}
      {hashSonucu && (
        <div style={{ marginTop: '20px', padding: '20px', backgroundColor: '#002200', border: '1px solid #00ff00', borderRadius: '8px' }}>
          <h3 style={{ color: '#00ff00', marginTop: 0 }}>Üretilen MAC Değeri (Hex):</h3>
          <p style={{ fontFamily: 'monospace', fontSize: '18px', color: '#fff', wordBreak: 'break-all', margin: 0 }}>
            {hashSonucu}
          </p>
        </div>
      )}

    </div>
  );
}