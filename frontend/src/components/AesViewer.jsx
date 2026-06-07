// src/components/AesViewer.jsx
import { useState } from 'react';
import aesData from '../data/aes_mock_data.json';

export default function AesViewer() {
  const steps = [
    { title: "Başlangıç Durumu (Initial State)", matrix: aesData.initial_state },
    { title: "1. Round: SubBytes", matrix: aesData.rounds[0].sub_bytes },
    { title: "1. Round: ShiftRows", matrix: aesData.rounds[0].shift_rows },
    { title: "1. Round: MixColumns", matrix: aesData.rounds[0].mix_columns },
    { title: "1. Round: AddRoundKey", matrix: aesData.rounds[0].add_round_key }
  ];
  const [currentStep, setCurrentStep] = useState(0);

  const sonrakiAdim = () => { if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1); };
  const oncekiAdim = () => { if (currentStep > 0) setCurrentStep(currentStep - 1); };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ color: '#fff' }}>AES-128 Şifreleme Adımları</h2>
      <p style={{ color: '#ccc' }}>Şifrelenecek Metin: <strong style={{ color: '#00ff00' }}>{aesData.plaintext}</strong></p>
      
      <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
        <button onClick={oncekiAdim} disabled={currentStep === 0}
          style={{ padding: '10px 20px', cursor: currentStep === 0 ? 'not-allowed' : 'pointer', backgroundColor: currentStep === 0 ? '#555' : '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
          ⬅ Geri
        </button>
        <button onClick={sonrakiAdim} disabled={currentStep === steps.length - 1}
          style={{ padding: '10px 20px', cursor: currentStep === steps.length - 1 ? 'not-allowed' : 'pointer', backgroundColor: currentStep === steps.length - 1 ? '#555' : '#007bff', color: 'white', border: 'none', borderRadius: '4px', fontWeight: 'bold' }}>
          İleri ➡
        </button>
      </div>

      <div style={{ padding: '30px', border: '1px solid #555', borderRadius: '8px', backgroundColor: '#1e1e1e' }}>
        <h3 style={{ marginTop: 0, color: '#61dafb', textAlign: 'center' }}>{steps[currentStep].title}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 60px)', gap: '10px', justifyContent: 'center', marginTop: '20px' }}>
          {steps[currentStep].matrix.map((satir, satirIndex) => (
            satir.map((hucre, hucreIndex) => {
              let isChanged = false;
              if (currentStep > 0 && steps[currentStep - 1].matrix[satirIndex][hucreIndex] !== hucre) isChanged = true;
              return (
                <div key={`${satirIndex}-${hucreIndex}`} 
                  style={{ width: '60px', height: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#2d2d2d', color: isChanged ? '#ff9900' : '#00ff00', border: isChanged ? '2px solid #ff9900' : '2px solid #444', borderRadius: '8px', fontFamily: 'monospace', fontSize: '22px', fontWeight: 'bold', boxShadow: isChanged ? '0 0 12px rgba(255,153,0,0.6)' : '0 4px 6px rgba(0,0,0,0.3)', transition: 'all 0.3s ease' }}>
                  {hucre}
                </div>
              );
            })
          ))}
        </div>
      </div>
    </div>
  );
}