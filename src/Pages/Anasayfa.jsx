import React, { useState, useEffect } from 'react';
import YeniKelime from '../Components/YeniKelime';
import KelimeKarti from '../Components/KelimeKarti';
import { yeniKelimeOlustur } from '../Interfaces/KelimeModeli';

function Anasayfa() {
  const [tema, setTema] = useState(() => {
    return localStorage.getItem('anki_sozluk_tema') || 'light';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema);
    localStorage.setItem('anki_sozluk_tema', tema);
  }, [tema]);

  const temaDegistir = () => {
    setTema((onceki) => (onceki === 'light' ? 'dark' : 'light'));
  };

  const [diller, setDiller] = useState(() => {
    const kayitliDiller = localStorage.getItem('anki_sozluk_diller');
    return kayitliDiller ? JSON.parse(kayitliDiller) : [];
  });

  const [eklenecekDil, setEklenecekDil] = useState(() => (diller.length > 0 ? diller[0] : ''));
  const [goruntulenenDil, setGoruntulenenDil] = useState(() => (diller.length > 0 ? diller[0] : ''));

  const [kelimeler, setKelimeler] = useState(() => {
    const kayitli = localStorage.getItem('anki_sozluk_kelimeler');
    return kayitli ? JSON.parse(kayitli) : [];
  });

  useEffect(() => {
    localStorage.setItem('anki_sozluk_diller', JSON.stringify(diller));
  }, [diller]);

  useEffect(() => {
    localStorage.setItem('anki_sozluk_kelimeler', JSON.stringify(kelimeler));
  }, [kelimeler]);


  useEffect(() => {
    if (goruntulenenDil) {
      setEklenecekDil(goruntulenenDil);
    }
  }, [goruntulenenDil]);

  const yeniDilEkle = (yeniAd) => {
    const temizAd = yeniAd.trim();
    if (!temizAd) return;

    const varOlan = diller.find((d) => d.toLowerCase() === temizAd.toLowerCase());
    if (!varOlan) {
      setDiller([...diller, temizAd]);
      setEklenecekDil(temizAd);
      setGoruntulenenDil(temizAd);
    } else {
      setEklenecekDil(varOlan);
      setGoruntulenenDil(varOlan);
    }
  };

  const dilSil = (e, silinecekDil) => {
    e.stopPropagation();

    const guncelDiller = diller.filter((d) => d !== silinecekDil);
    setDiller(guncelDiller);
    setKelimeler(kelimeler.filter((k) => k.dil !== silinecekDil));

    const yedekDil = guncelDiller.length > 0 ? guncelDiller[0] : '';
    if (eklenecekDil === silinecekDil) setEklenecekDil(yedekDil);
    if (goruntulenenDil === silinecekDil) setGoruntulenenDil(yedekDil);
  };

  const kelimeEkleVeyaArtir = (yabanciKelime, turkceAnlam, ornekCumle, okunus = '', hedefDil) => {
    const aktifHedef = hedefDil || eklenecekDil;
    if (!aktifHedef) return;

    const temizYabanci = yabanciKelime.trim().toLocaleLowerCase('en-US');
    const yeniOkunus = okunus.trim();

    const mevcutIndex = kelimeler.findIndex(
      (k) =>
        k.dil === aktifHedef &&
        k.yabanciKelime.trim().toLocaleLowerCase('en-US') === temizYabanci
    );

    if (mevcutIndex > -1) {
      const guncelListe = [...kelimeler];
      const mevcutKart = guncelListe[mevcutIndex];

      guncelListe[mevcutIndex] = {
        ...mevcutKart,
        frekans: mevcutKart.frekans + 1,
        okunus: yeniOkunus ? yeniOkunus : mevcutKart.okunus,
      };
      setKelimeler(guncelListe);
    } else {
      const yeni = yeniKelimeOlustur(yabanciKelime, turkceAnlam, '', aktifHedef, yeniOkunus);
      setKelimeler([yeni, ...kelimeler]);
    }

    setGoruntulenenDil(aktifHedef);
  };

  const kelimeGuncelle = (id, guncelKelime) => {
    setKelimeler(kelimeler.map((k) => (k.id === id ? guncelKelime : k)));
  };

  const kelimeSil = (id) => {
    setKelimeler(kelimeler.filter((k) => k.id !== id));
  };

  const filtreliVeSiraliKelimeler = kelimeler
    .filter((k) => k.dil === goruntulenenDil)
    .sort((a, b) => b.frekans - a.frekans);

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-end mb-2">
        <button
          onClick={temaDegistir}
          className="btn btn-sm rounded-pill px-3 py-2 shadow-sm"
          style={{
            backgroundColor: 'var(--card-bg)',
            color: 'var(--title-color)',
            border: '1px solid var(--card-border)',
            fontWeight: '500',
          }}
        >
          {tema === 'light' ? '🌙 Karanlık Mod' : '☀️ Aydınlık Mod'}
        </button>
      </div>

      <div className="text-center mb-4">
        <h1 className="bitig-logo mb-1">
          Bitig
        </h1>
        <p className="small" style={{ color: 'var(--text-muted)' }}>
          Kendi dil klasörlerini oluştur, tekrar eklediğin kelimeler önem sırasına göre en üste taşınsın
        </p>
      </div>

      <div className="row g-4 align-items-start">
        <div className="col-12 col-lg" style={{ flex: '0 0 30%', maxWidth: '30%' }}>
          <YeniKelime
            diller={diller}
            seciliDil={eklenecekDil}
            onDilSec={setEklenecekDil}
            onYeniDilEkle={yeniDilEkle}
            kelimeler={kelimeler}
            onKelimeEkle={kelimeEkleVeyaArtir}
          />
        </div>

        <div className="col-12 col-lg" style={{ flex: '0 0 70%', maxWidth: '70%' }}>
          {diller.length === 0 ? (
            <div className="alert text-center p-5 shadow-sm pastel-form" style={{ color: 'var(--title-color)' }}>
              <h5 className="fw-semibold mb-2">Henüz Bir Dil Klasörün Yok</h5>
              <p className="mb-0 small">
                Başlamak için sol taraftaki <strong>"Eklenecek Klasörü Seç"</strong> sekmesine tıklayıp ilk dil klasörünü eklemelisin.
              </p>
            </div>
          ) : (
            <>
              <div className="d-flex align-items-center gap-2 mb-3 flex-wrap">
                {diller.map((dil) => {
                  const kelimeSayisi = kelimeler.filter((k) => k.dil === dil).length;
                  const aktifMi = goruntulenenDil === dil;

                  return (
                    <div
                      key={dil}
                      onClick={() => setGoruntulenenDil(dil)}
                      className="btn btn-sm rounded-pill px-3 py-2 shadow-sm d-flex align-items-center gap-2"
                      style={
                        aktifMi
                          ? { backgroundColor: 'var(--purple-btn)', color: '#fff', fontWeight: '600', cursor: 'pointer' }
                          : {
                              backgroundColor: 'var(--card-bg)',
                              color: 'var(--title-color)',
                              border: '1px solid var(--card-border)',
                              cursor: 'pointer',
                            }
                      }
                    >
                      <span>{dil}</span>
                      <span
                        className="badge rounded-pill"
                        style={{
                          backgroundColor: aktifMi ? 'rgba(255,255,255,0.22)' : 'var(--badge-bg)',
                          color: aktifMi ? '#fff' : 'var(--badge-text)',
                        }}
                      >
                        {kelimeSayisi}
                      </span>
                      <span
                        onClick={(e) => dilSil(e, dil)}
                        title="Klasörü Sil"
                        style={{ fontSize: '0.75rem', opacity: 0.75, marginLeft: '2px' }}
                      >
                        ✕
                      </span>
                    </div>
                  );
                })}
              </div>

              {filtreliVeSiraliKelimeler.length === 0 ? (
                <div className="alert text-center pastel-form py-5" style={{ color: 'var(--text-muted)' }}>
                  <strong>{goruntulenenDil}</strong> klasöründe henüz kelime yok.
                </div>
              ) : (
                <div className="row g-4">
                  {filtreliVeSiraliKelimeler.map((kelime) => (
                    <div className="col-md-4" key={kelime.id}>
                      <KelimeKarti
                        kelime={kelime}
                        diller={diller}
                        onSil={kelimeSil}
                        onGuncelle={kelimeGuncelle}
                      />
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Anasayfa;
