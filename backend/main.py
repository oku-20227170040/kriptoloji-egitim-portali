import sys
import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# ----------------------------------------------------------------------
# 1. VS CODE & PYTHON ORTAM AYARI (Çalışma dizini senkronizasyonu)
# ----------------------------------------------------------------------
current_dir = os.path.dirname(os.path.abspath(__file__))
if current_dir not in sys.path:
    sys.path.insert(0, current_dir)

app = FastAPI(title="Kriptoloji Eğitim Portalı - AES Adım Adım Motoru")

# Kemal'in React (Frontend) projesinden engelsiz bağlanabilmesi için CORS ayarı
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Geliştirme aşamasında her kökene izin ver
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ----------------------------------------------------------------------
# 2. KRİPTOGRAFİK MATEMATİK ALTYAPISI (AES Blokları)
# ----------------------------------------------------------------------

# Standart AES S-Box Tablosu (SubBytes adımında byte değişimi için)
AES_SBOX = [
    0x63, 0x7C, 0x77, 0x7B, 0xF2, 0x6B, 0x6F, 0xC5, 0x30, 0x01, 0x67, 0x2B, 0xFE, 0xD7, 0xAB, 0x76,
    0xCA, 0x82, 0xC9, 0x7D, 0xFA, 0x59, 0x47, 0xF0, 0xAD, 0xD4, 0xA2, 0xAF, 0x9C, 0xA4, 0x72, 0xC0,
    0xB7, 0xFD, 0x93, 0x26, 0x36, 0x3F, 0xF7, 0xCC, 0x34, 0xA5, 0xE5, 0xF1, 0x71, 0xD8, 0x31, 0x15,
    0x04, 0xC7, 0x23, 0xC3, 0x18, 0x96, 0x05, 0x9A, 0x07, 0x12, 0x80, 0xE2, 0xEB, 0x27, 0xB2, 0x75,
    0x09, 0x83, 0x2C, 0x1A, 0x1B, 0x6E, 0x5A, 0xA0, 0x52, 0x3B, 0xD6, 0xB3, 0x29, 0xE3, 0x2F, 0x84,
    0x53, 0xD1, 0x00, 0xED, 0x20, 0xFC, 0xB1, 0x5B, 0x6A, 0xCB, 0xBE, 0x39, 0x4A, 0x4C, 0x58, 0xCF,
    0xD0, 0xEF, 0xAA, 0xFB, 0x43, 0x4D, 0x33, 0x85, 0x45, 0xF9, 0x02, 0x7F, 0x50, 0x3C, 0x9F, 0xA8,
    0x51, 0xA3, 0x40, 0x8F, 0x92, 0x9D, 0x38, 0xF5, 0xBC, 0xB6, 0xDA, 0x21, 0x10, 0xFF, 0xF3, 0xD2,
    0xCD, 0x0C, 0x13, 0xEC, 0x5F, 0x97, 0x44, 0x17, 0xC4, 0xA7, 0x7E, 0x3D, 0x64, 0x5D, 0x19, 0x73,
    0x60, 0x81, 0x4F, 0xDC, 0x22, 0x2A, 0x90, 0x88, 0x46, 0xEE, 0xB8, 0x14, 0xDE, 0x5E, 0x0B, 0xDB,
    0xE0, 0x32, 0x3A, 0x0A, 0x49, 0x06, 0x24, 0x5C, 0xC2, 0xD3, 0xAC, 0x62, 0x91, 0x95, 0xE4, 0x79,
    0xE7, 0xC8, 0x37, 0x6D, 0x8D, 0xD5, 0x4E, 0xA9, 0x6C, 0x56, 0xF4, 0xEA, 0x65, 0x7A, 0xAE, 0x08,
    0xBA, 0x78, 0x25, 0x2E, 0x1C, 0xA6, 0xB4, 0xC6, 0xE8, 0xDD, 0x74, 0x1F, 0x4B, 0xBD, 0x8B, 0x8A,
    0x70, 0x3E, 0xB5, 0x66, 0x48, 0x03, 0xF6, 0x0E, 0x61, 0x35, 0x57, 0xB9, 0x86, 0xC1, 0x1D, 0x9E,
    0xE1, 0xF8, 0x98, 0x11, 0x69, 0xD9, 0x8E, 0x94, 0x9B, 0x1E, 0x87, 0xE9, 0xCE, 0x55, 0x28, 0xDF,
    0x8C, 0xA1, 0x89, 0x0D, 0xBF, 0xE6, 0x42, 0x68, 0x41, 0x99, 0x2D, 0x0F, 0xB0, 0x54, 0xBB, 0x16
]

def gcmul(a, b):
    """Galois Alanı GF(2^8) üzerinde Russian Peasant mantığıyla iki byte çarpımı."""
    p = 0
    for _ in range(8):
        if b & 1:
            p ^= a
        hi_bit_set = a & 0x80
        a <<= 1
        a &= 0xFF
        if hi_bit_set:
            a ^= 0x1B  # AES İndirgenemez Polinomu (x^8 + x^4 + x^3 + x + 1)
        b >>= 1
    return p

def text_to_matrix(text):
    """Kullanıcının metnini 16 byte'a tamamlar ve sütun öncelikli 4x4 matrise dizer."""
    byte_data = text.encode('utf-8')[:16].ljust(16, b'\x00')
    matrix = [["0x00" for _ in range(4)] for _ in range(4)]
    idx = 0
    for c in range(4):
        for r in range(4):
            matrix[r][c] = hex(byte_data[idx])
            idx += 1
    return matrix

def sub_bytes_step(state_matrix):
    """Matrisi resmi AES S-Box tablosundaki karşılıklarına göre dönüştürür."""
    new_matrix = []
    for row in state_matrix:
        new_row = [hex(AES_SBOX[int(val, 16)]) for val in row]
        new_matrix.append(new_row)
    return new_matrix

def shift_rows_step(state_matrix):
    """Matris satırlarını indeks numaraları kadar sola kaydırır (0, 1, 2, 3)."""
    new_matrix = []
    for r in range(4):
        row = state_matrix[r]
        shifted_row = row[r:] + row[:r]
        new_matrix.append(shifted_row)
    return new_matrix

def mix_columns_step(state_matrix):
    """Matris sütunlarını Galois Alanında (GF(2^8)) sabit AES matrisiyle çarpar."""
    int_matrix = [[int(val, 16) for val in row] for row in state_matrix]
    new_matrix = [["0x00" for _ in range(4)] for _ in range(4)]
    
    for c in range(4):
        s0 = int_matrix[0][c]
        s1 = int_matrix[1][c]
        s2 = int_matrix[2][c]
        s3 = int_matrix[3][c]
        
        # AES MixColumns standardı XOR kombinasyonları
        new_matrix[0][c] = hex(gcmul(2, s0) ^ gcmul(3, s1) ^ s2 ^ s3)
        new_matrix[1][c] = hex(s0 ^ gcmul(2, s1) ^ gcmul(3, s2) ^ s3)
        new_matrix[2][c] = hex(s0 ^ s1 ^ gcmul(2, s2) ^ gcmul(3, s3))
        new_matrix[3][c] = hex(gcmul(3, s0) ^ s1 ^ s2 ^ gcmul(2, s3))
        
    return new_matrix

def add_round_key_step(state_matrix, key_matrix):
    """State matris elemanları ile anahtar matris elemanlarını XOR'lar."""
    new_matrix = [["0x00" for _ in range(4)] for _ in range(4)]
    for r in range(4):
        for c in range(4):
            val_state = int(state_matrix[r][c], 16)
            val_key = int(key_matrix[r][c], 16)
            new_matrix[r][c] = hex(val_state ^ val_key)
    return new_matrix

# ----------------------------------------------------------------------
# 3. API VERİ MODELLERİ VE UÇ NOKTASI (ENDPOINT)
# ----------------------------------------------------------------------

class CryptoRequest(BaseModel):
    text: str
    key: str

@app.post("/api/aes")
def process_aes(data: CryptoRequest):
    # Girdi metnini ve anahtarı başlangıç 4x4 matrislerine çeviriyoruz
    state = text_to_matrix(data.text)
    key_matrix = text_to_matrix(data.key) # Anahtar da 16 byte formatına girer
    
    rounds_data = []
    
    # --- ROUND 0: İlk Anahtar Ekleme (Pre-Round) ---
    state = add_round_key_step(state, key_matrix)
    
    # --- ROUND 1 - 9: Standart Blok Şifreleme Döngüleri ---
    for r in range(1, 10):
        state_after_sub = sub_bytes_step(state)
        state_after_shift = shift_rows_step(state_after_sub)
        state_after_mix = mix_columns_step(state_after_shift)
        state_after_key = add_round_key_step(state_after_mix, key_matrix)
        
        # Kemal'in arayüzde animasyonla oynatabilmesi için bu round'un her adımını pakete ekle
        rounds_data.append({
            "round_number": r,
            "after_sub_bytes": state_after_sub,
            "after_shift_rows": state_after_shift,
            "after_mix_columns": state_after_mix,
            "after_add_round_key": state_after_key
        })
        
        # Bir sonraki döngüye güncel durumla devam et
        state = state_after_key

    # --- ROUND 10: Kapanış Döngüsü (MixColumns ADIMI YOKTUR!) ---
    state_after_sub10 = sub_bytes_step(state)
    state_after_shift10 = shift_rows_step(state_after_sub10)
    state_after_key10 = add_round_key_step(state_after_shift10, key_matrix)
    
    rounds_data.append({
        "round_number": 10,
        "after_sub_bytes": state_after_sub10,
        "after_shift_rows": state_after_shift10,
        "after_mix_columns": state_after_shift10, # MixColumns adımı es geçilir, matris korunur
        "after_add_round_key": state_after_key10
    })

    # Kemal'in React tarafında tek bir döngüyle basabileceği nihai çıktı paketi:
    return {
        "status": "success",
        "input_text": data.text,
        "key_used": data.key,
        "rounds": rounds_data
    }