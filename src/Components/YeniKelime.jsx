import React, { useState } from 'react';

function YeniKelime({ diller = [], seciliDil, onDilSec, onYeniDilEkle, kelimeler = [], onKelimeEkle }) {
  const [yabanciKelime, setYabanciKelime] = useState('');
  const [okunus, setOkunus] = useState('');
  const [turkceAnlam, setTurkceAnlam] = useState('');
  
  // İki aşamalı kontrol state'leri
  const [yeniKelimeModu, setYeniKelimeModu] = useState(false);
  const [bilgiMesaji, setBilgiMesaji] = useState('');
  
  const [menuAcik, setMenuAcik] = useState(false);
  const [yeniDilAdi, setYeniDilAdi] = useState('');

  // Yabancı kelime kutusu değiştiğinde ikinci aşamayı sıfırla
  const kelimeDegisti = (deger) => {
    setYabanciKelime(deger);
    if (yeniKelimeModu) {
      setYeniKelimeModu(false);
      setOkunus('');
      setTurkceAnlam('');
    }
    if (bilgiMesaji) setBilgiMesaji('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const temizKelime = yabanciKelime.trim();
    if (!seciliDil || !temizKelime) return;

    // Önce kelimenin seçili dilde var olup olmadığını kontrol et
    if (!yeniKelimeModu) {
      const mevcutMu = kelimeler.some(
        (k) =>
          k.dil === seciliDil &&
          k.yabanciKelime.trim().toLocaleLowerCase('en-US') === temizKelime.toLocaleLowerCase('en-US')
      );

      if (mevcutMu) {
        // Kelime zaten varsa anlam sormadan doğrudan tekrar sayısını 1 artır
        onKelimeEkle(temizKelime, '', '', '', seciliDil);
        setBilgiMesaji(`"${temizKelime}" zaten kayıtlı! Tekrar sayısı artırıldı.`);
        setYabanciKelime('');
        return;
      } else {
        // Kelime yoksa anlam ve okunuş kutularını aç
        setYeniKelimeModu(true);
        return;
      }
    }

    // Yeni kelime için anlam girildikten sonra kaydet
    if (!turkceAnlam.trim()) return;

    onKelimeEkle(temizKelime, turkceAnlam, '', okunus, seciliDil);
    setBilgiMesaji(`"${temizKelime}" sözlüğe eklendi.`);
    setYabanciKelime('');
    setOkunus('');
    setTurkceAnlam('');
    setYeniKelimeModu(false);
  };

  const klasorOlustur = () => {
    if (!yeniDilAdi.trim()) return;
    onYeniDilEkle(yeniDilAdi);
    setYeniDilAdi('');
    setMenuAcik(false);
  };

  return (
    <form onSubmit={handleSubmit} className="card p-4 shadow-sm pastel-form sticky-top" style={{ top: '20px' }}>
      <h5 className="mb-3 fw-semibold" style={{ color: 'var(--title-color)' }}>
        Yeni Kelime Ekle
      </h5>

      {/* Klasör Seçimi */}
      <div className="mb-3 position-relative">
        <button
          type="button"
          onClick={() => setMenuAcik(!menuAcik)}
          className="form-control shadow-sm d-flex justify-content-between align-items-center text-start"
          style={{
            backgroundColor: 'var(--input-bg)',
            color: 'var(--title-color)',
            borderColor: 'var(--card-border)',
            fontWeight: '500',
          }}
        >
          <span>{seciliDil ? seciliDil : 'Eklenecek Klasörü Seç'}</span>
          <span style={{ fontSize: '0.8rem' }}>{menuAcik ? '▲' : '▼'}</span>
        </button>

        {menuAcik && (
          <div
            className="card p-2 shadow mt-1 position-absolute w-100"
            style={{
              zIndex: 1000,
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--card-border)',
              borderRadius: '12px',
            }}
          >
            {diller.length > 0 && (
              <div className="mb-2" style={{ maxHeight: '160px', overflowY: 'auto' }}>
                {diller.map((dil) => {
                  const sayi = kelimeler.filter((k) => k.dil === dil).length;
                  const aktif = seciliDil === dil;

                  return (
                    <div
                      key={dil}
                      onClick={() => {
                        onDilSec(dil);
                        setMenuAcik(false);
                        setYeniKelimeModu(false);
                      }}
                      className="d-flex justify-content-between align-items-center px-2 py-2 rounded mb-1"
                      style={{
                        backgroundColor: aktif ? 'var(--badge-bg)' : 'transparent',
                        color: 'var(--text-main)',
                        cursor: 'pointer',
                        fontWeight: aktif ? '600' : '400',
                      }}
                    >
                      <span>{dil}</span>
                      <span className="badge rounded-pill badge-pastel-blue">{sayi}</span>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="d-flex gap-1 pt-1" style={{ borderTop: '1px solid var(--card-border)' }}>
              <input
                type="text"
                className="form-control form-control-sm"
                placeholder="+ Yeni Dil / Klasör"
                value={yeniDilAdi}
                onChange={(e) => setYeniDilAdi(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    klasorOlustur();
                  }
                }}
              />
              <button
                type="button"
                onClick={klasorOlustur}
                className="btn btn-sm btn-pastel-purple px-2"
              >
                Ekle
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Sadece Yabancı Kelime Kutusu */}
      <div className="mb-3">
        <input
          type="text"
          className="form-control shadow-sm"
          placeholder="Yabancı Kelime"
          value={yabanciKelime}
          onChange={(e) => kelimeDegisti(e.target.value)}
          disabled={!seciliDil}
          required
        />
      </div>

      {/* Kelime Yoksa Açılan Okunuş ve Anlam Kutuları */}
      {yeniKelimeModu && (
        <>
          <div className="mb-2">
            <small style={{ color: 'var(--title-color)', fontWeight: '500' }}>
              ✨ Yeni kelime! Detayları girebilirsin:
            </small>
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="Okunuşu (Opsiyonel)"
              value={okunus}
              onChange={(e) => setOkunus(e.target.value)}
              autoFocus
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control shadow-sm"
              placeholder="Türkçe Anlamı"
              value={turkceAnlam}
              onChange={(e) => setTurkceAnlam(e.target.value)}
              required
            />
          </div>
        </>
      )}

      {/* İşlem Sonucu Kısa Bildirim */}
      {bilgiMesaji && (
        <div
          className="alert py-2 px-3 mb-3 small text-center"
          style={{
            backgroundColor: 'var(--badge-bg)',
            color: 'var(--badge-text)',
            border: '1px solid var(--card-border)',
            borderRadius: '10px',
          }}
        >
          {bilgiMesaji}
        </div>
      )}

      <button type="submit" className="btn btn-pastel-purple w-100 py-2" disabled={!seciliDil}>
        {yeniKelimeModu ? 'Sözlüğe Kaydet' : 'Kontrol Et / Ekle'}
      </button>
    </form>
  );
}

export default YeniKelime;
