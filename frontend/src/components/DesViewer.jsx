// src/components/DesViewer.jsx
import { useState } from 'react';

export default function DesViewer() {
  const [mod, setMod] = useState('DES');
  const [metin, setMetin] = useState('GIZLI_VERI');
  const [sifreleniyor, setSifreleniyor] = useState(false);
  const [sonuc, setSonuc] = useState(null);

  const mockSifrele = () => {
    setSifreleniyor(true);
    setSonuc(null);
    setTimeout(() => {
      setSonuc(mod === 'DES' ? '85E813540F0AB405' : '7112CB4390A72DE4');
      setSifreleniyor(false);
    }, 1200);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>{mod === 'DES' ? 'DES (Data Encryption Standard)' : '3-DES (Triple DES)'}</span>
        
        {/* Mod Seçici Butonlar */}
        <div style={{ display: 'flex', gap: '5px', backgroundColor: '#1e1e1e', padding: '5px', borderRadius: '8px' }}>
          <button onClick={() => setMod('DES')} style={{ padding: '8px 15px', borderRadius: '4px', border: 'none', cursor: 'pointer', backgroundColor: mod === 'DES' ? '#007bff' : 'transparent', color: '#fff', fontWeight: 'bold' }}>DES</button>
          <button onClick={() => setMod('3-DES')} style={{ padding: '8px 15px', borderRadius: '4px', border: 'none', cursor: 'pointer', backgroundColor: mod === '3-DES' ? '#e50914' : 'transparent', color: '#fff', fontWeight: 'bold' }}>3-DES</button>
        </div>
      </h2>
      
      <p style={{ color: '#ccc', marginBottom: '20px' }}>
        Feistel Ağı mimarisini kullanan blok şifreleme algoritması. 
        {mod === 'DES' ? ' 64-bit anahtar (56-bit aktif) kullanılır.' : ' DES algoritmasının 3 kez art arda çalıştırılmış (Encrypt-Decrypt-Encrypt) halidir.'}
      </p>

      {/* Girdi Alanı */}
      <div style={{ backgroundColor: '#1e1e1e', padding: '20px', borderRadius: '8px', border: '1px solid #444', marginBottom: '20px' }}>
        <label style={{ display: 'block', color: '#61dafb', marginBottom: '5px', fontWeight: 'bold' }}>Metin (Plaintext):</label>
        <input type="text" value={metin} onChange={(e) => setMetin(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #555', backgroundColor: '#2d2d2d', color: '#fff', marginBottom: '15px' }} />
        
        <button onClick={mockSifrele} disabled={sifreleniyor} style={{ width: '100%', padding: '12px', backgroundColor: sifreleniyor ? '#555' : (mod === 'DES' ? '#007bff' : '#e50914'), color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold', cursor: sifreleniyor ? 'wait' : 'pointer' }}>
          {sifreleniyor ? 'Şifreleniyor...' : `${mod} ile Şifrele`}
        </button>
      </div>

      {/* Feistel Ağı Görselleştirmesi (Temsili) */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '10px', padding: '20px', backgroundColor: '#111', borderRadius: '8px', border: '1px dashed #555' }}>
        <h3 style={{ color: '#aaa', margin: 0 }}>Feistel Ağı (1. Round)</h3>
        
        <div style={{ display: 'flex', gap: '40px', color: '#00ff00', fontFamily: 'monospace', fontSize: '20px' }}>
          <div style={{ padding: '10px 20px', border: '2px solid #00ff00', borderRadius: '4px' }}>Sol (L0)</div>
          <div style={{ padding: '10px 20px', border: '2px solid #00ff00', borderRadius: '4px' }}>Sağ (R0)</div>
        </div>
        
        {/* Çaprazlama Okları */}
        <div style={{ color: '#888', fontSize: '24px' }}> ↘ ↙ </div>
        
        <div style={{ display: 'flex', gap: '40px', color: '#ff9900', fontFamily: 'monospace', fontSize: '20px' }}>
          <div style={{ padding: '10px 20px', border: '2px solid #ff9900', borderRadius: '4px' }}>L1 = R0</div>
          <div style={{ padding: '10px 20px', border: '2px solid #ff9900', borderRadius: '4px' }}>R1 = L0 ⊕ f(R0, K1)</div>
        </div>
      </div>

      {/* Sonuç Alanı */}
      {sonuc && (
        <div style={{ marginTop: '20px', padding: '20px', backgroundColor: mod === 'DES' ? '#001f3f' : '#330000', border: mod === 'DES' ? '1px solid #007bff' : '1px solid #e50914', borderRadius: '8px' }}>
          <h3 style={{ color: '#fff', marginTop: 0 }}>Ciphertext (Hex):</h3>
          <p style={{ fontFamily: 'monospace', fontSize: '22px', color: '#00ff00', margin: 0 }}>{sonuc}</p>
        </div>
      )}
    </div>
  );
}