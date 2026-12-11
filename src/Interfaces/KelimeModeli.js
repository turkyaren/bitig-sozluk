export const yeniKelimeOlustur = (yabanciKelime, turkceAnlam, ornekCumle = "", dil = "İngilizce", okunus = "") => {
  return {
    id: Date.now().toString(),
    yabanciKelime: yabanciKelime.trim(),
    turkceAnlam: turkceAnlam.trim(),
    ornekCumle: ornekCumle.trim(),
    okunus: okunus.trim(),
    dil: dil,
    frekans: 1,
  };
};
