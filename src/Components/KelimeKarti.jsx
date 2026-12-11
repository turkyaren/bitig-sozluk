import React, { useState } from 'react';

function KelimeKarti({ kelime, diller = [], onSil, onGuncelle }) {
  const [asama, setAsama] = useState(0);
  const [duzenlemeModu, setDuzenlemeModu] = useState(false);
  const [yeniYabanci, setYeniYabanci] = useState(kelime.yabanciKelime || '');
  const [yeniOkunus, setYeniOkunus] = useState(kelime.okunus || '');
  const [yeniAnlam, setYeniAnlam] = useState(kelime.turkceAnlam || '');

  const kartaTiklandi = () => {
    if (asama === 0) {
      setAsama(kelime.okunus ? 1 : 2);
    } else if (asama === 1) {
      setAsama(2);
    } else {
      setAsama(0);
    }
  };

  const guncellemeyiKaydet = () => {
    if (!yeniYabanci.trim() || !yeniAnlam.trim()) return;

    onGuncelle(kelime.id, {
      ...kelime,
      yabanciKelime: yeniYabanci.trim(),
      okunus: yeniOkunus.trim(),
      turkceAnlam: yeniAnlam.trim(),
    });
    setDuzenlemeModu(false);
  };

  const klasorDegistir = (yeniDil) => {
    onGuncelle(kelime.id, {
      ...kelime,
      dil: yeniDil,
    });
  };

  return (
    <div className="card h-100 shadow-sm pastel-card">
      <div className="card-header bg-transparent border-0 pt-3 d-flex justify-content-between align-items-center">
        <span className="badge badge-pastel-blue rounded-pill px-3 py-2">
          🔄 Tekrar: {kelime.frekans}
        </span>
      </div>

      <div className="card-body d-flex flex-column justify-content-between">
        {duzenlemeModu ? (
          <div>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Yabancı Kelime"
              value={yeniYabanci}
              onChange={(e) => setYeniYabanci(e.target.value)}
            />
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Okunuşu (Opsiyonel)"
              value={yeniOkunus}
              onChange={(e) => setYeniOkunus(e.target.value)}
            />
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Türkçe Anlamı"
              value={yeniAnlam}
              onChange={(e) => setYeniAnlam(e.target.value)}
            />
            <button className="btn btn-sm btn-pastel-purple me-2" onClick={guncellemeyiKaydet}>
              Kaydet
            </button>
            <button
              className="btn btn-sm"
              style={{ backgroundColor: 'var(--badge-bg)', color: 'var(--text-main)' }}
              onClick={() => setDuzenlemeModu(false)}
            >
              İptal
            </button>
          </div>
        ) : (
          <div
            onClick={kartaTiklandi}
            style={{ cursor: 'pointer' }}
            title="İlerlemek için karta tıklayın"
          >
            <div className="text-center my-3">
              <h4 className="card-title fw-bold mb-1" style={{ color: 'var(--title-color)' }}>
                {kelime.yabanciKelime}
              </h4>

              {asama >= 1 && kelime.okunus && (
                <div className="mt-2">
                  <span
                    className="badge rounded-pill px-3 py-2 badge-pastel-blue"
                    style={{ fontSize: '1.05rem' }}
                  >
                    [{kelime.okunus}]
                  </span>
                </div>
              )}
            </div>

            {asama === 2 && (
              <div className="p-3 text-center anlam-kutusu mt-2">
                <strong>{kelime.turkceAnlam}</strong>
              </div>
            )}

            {asama === 0 && (
              <p className="text-center small mb-0" style={{ color: 'var(--text-muted)' }}>
                {kelime.okunus ? '(Okunuş için tıklayın)' : '(Anlam için tıklayın)'}
              </p>
            )}
            {asama === 1 && (
              <p className="text-center small mt-2 mb-0" style={{ color: 'var(--text-muted)' }}>
                (Anlamı görmek için tekrar tıklayın)
              </p>
            )}
          </div>
        )}
      </div>

      <div className="card-footer bg-transparent border-0 pb-3 d-flex justify-content-between align-items-center gap-2">
        {diller.length > 1 ? (
          <select
            className="form-select form-select-sm"
            style={{
              width: 'auto',
              maxWidth: '130px',
              fontSize: '0.8rem',
            }}
            value={kelime.dil || diller[0]}
            onChange={(e) => klasorDegistir(e.target.value)}
            title="Başka klasöre taşı"
          >
            {diller.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        ) : (
          <div />
        )}

        <div className="d-flex gap-2">
          <button
            className="btn btn-sm"
            style={{ backgroundColor: 'var(--edit-btn-bg)', color: 'var(--edit-btn-text)' }}
            onClick={() => setDuzenlemeModu(!duzenlemeModu)}
          >
            Düzenle
          </button>
          <button
            className="btn btn-sm"
            style={{ backgroundColor: 'var(--del-btn-bg)', color: 'var(--del-btn-text)' }}
            onClick={() => onSil(kelime.id)}
          >
            Sil
          </button>
        </div>
      </div>
    </div>
  );
}

export default KelimeKarti;
