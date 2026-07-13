import React, { useState, useEffect } from 'react';

function App() {
  // --- LOCALSTORAGE & STATE (LİSTELEME BAŞLANGICI) ---
  const [kitaplar, setKitaplar] = useState(() => {
    const kayitliKitaplar = localStorage.getItem('kitaplar');
    return kayitliKitaplar ? JSON.parse(kayitliKitaplar) : [];
  });

  const [kitapAdi, setKitapAdi] = useState('');
  const [yazarAdi, setYazarAdi] = useState('');
  const [tur, setTur] = useState('');       // YENİ: kategori/tür
  const [puan, setPuan] = useState(0);      // YENİ: puan (0-5)

  const [guncellenenId, setGuncellenenId] = useState(null);

  useEffect(() => {
    localStorage.setItem('kitaplar', JSON.stringify(kitaplar));
  }, [kitaplar]);

  const handleKaydet = (e) => {
    e.preventDefault();
    if (!kitapAdi || !yazarAdi) return alert('Lütfen tüm alanları doldurun!');

    if (guncellenenId) {
      const yeniListe = kitaplar.map((kitap) =>
        kitap.id === guncellenenId
          ? { ...kitap, ad: kitapAdi, yazar: yazarAdi, tur, puan }
          : kitap
      );
      setKitaplar(yeniListe);
      setGuncellenenId(null);
    } else {
      const yeniKitap = {
        id: Date.now().toString(),
        ad: kitapAdi,
        yazar: yazarAdi,
        tur: tur || 'Belirtilmedi',
        puan: puan,
        okundumu: false
      };
      setKitaplar([...kitaplar, yeniKitap]);
    }

    setKitapAdi('');
    setYazarAdi('');
    setTur('');
    setPuan(0);
  };

  const handleDuzenleModu = (kitap) => {
    setGuncellenenId(kitap.id);
    setKitapAdi(kitap.ad);
    setYazarAdi(kitap.yazar);
    setTur(kitap.tur || '');
    setPuan(kitap.puan || 0);
  };

  const handleDurumDegistir = (id) => {
    const yeniListe = kitaplar.map((kitap) =>
      kitap.id === id ? { ...kitap, okundumu: !kitap.okundumu } : kitap
    );
    setKitaplar(yeniListe);
  };

  const handleSil = (id) => {
    const yeniListe = kitaplar.filter((kitap) => kitap.id !== id);
    setKitaplar(yeniListe);
  };

  // Yıldız puan bileşeni (form için tıklanabilir)
  const YildizSecici = ({ value, onChange }) => (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          type="button"
          key={star}
          onClick={() => onChange(star)}
          className={`text-2xl leading-none transition-colors ${
            star <= value ? 'text-amber-400' : 'text-slate-300'
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 font-sans text-slate-800">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-4xl font-extrabold text-center text-indigo-600 mb-8 tracking-tight">
          Kişisel Kitap Takip Kütüphanem
        </h1>

        <div className="bg-white p-6 rounded-2xl shadow-md mb-8 transition-all">
          <h2 className="text-xl font-bold mb-4 text-slate-700">
            {guncellenenId ? '📖 Kitap Bilgilerini Güncelle' : '➕ Yeni Kitap Ekle'}
          </h2>
          <form onSubmit={handleKaydet} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Kitap Adı"
              value={kitapAdi}
              onChange={(e) => setKitapAdi(e.target.value)}
              className="p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />
            <input
              type="text"
              placeholder="Yazar Adı"
              value={yazarAdi}
              onChange={(e) => setYazarAdi(e.target.value)}
              className="p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
            />

            {/* YENİ: Tür seçimi (select ile sabit kategoriler) */}
            <select
              value={tur}
              onChange={(e) => setTur(e.target.value)}
              className="p-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
            >
              <option value="">Tür Seçin</option>
              <option value="Roman">Roman</option>
              <option value="Bilim Kurgu">Bilim Kurgu</option>
              <option value="Klasik">Klasik</option>
              <option value="Kişisel Gelişim">Kişisel Gelişim</option>
              <option value="Tarih">Tarih</option>
              <option value="Diğer">Diğer</option>
            </select>

            {/* YENİ: Puan seçimi (yıldız) */}
            <div className="flex items-center gap-3 p-3 border border-slate-200 rounded-xl">
              <span className="text-sm text-slate-500">Puan:</span>
              <YildizSecici value={puan} onChange={setPuan} />
            </div>

            <button
              type="submit"
              className={`md:col-span-2 p-3 font-semibold text-white rounded-xl shadow-sm transition-colors text-sm ${
                guncellenenId ? 'bg-amber-500 hover:bg-amber-600' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
            >
              {guncellenenId ? 'Değişiklikleri Kaydet' : 'Kütüphaneye Ekle'}
            </button>
          </form>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-md">
          <h2 className="text-xl font-bold mb-4 text-slate-700">Kitap Listem ({kitaplar.length})</h2>

          {kitaplar.length === 0 ? (
            <p className="text-slate-400 text-center py-6 text-sm">Kütüphaneniz henüz boş. Yukarıdan kitap ekleyerek başlayın!</p>
          ) : (
            <div className="space-y-3">
              {kitaplar.map((kitap) => (
                <div
                  key={kitap.id}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 border rounded-xl transition-all ${
                    kitap.okundumu ? 'bg-emerald-50 border-emerald-200' : 'bg-slate-50 border-slate-100'
                  }`}
                >
                  <div className="mb-3 sm:mb-0">
                    <h3 className={`font-bold text-base ${kitap.okundumu ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                      {kitap.ad}
                    </h3>
                    <p className={`text-xs ${kitap.okundumu ? 'line-through text-slate-400' : 'text-slate-500'}`}>
                      Yazar: {kitap.yazar}
                    </p>
                    {/* YENİ: Tür etiketi ve yıldızlar */}
                    <div className="flex items-center gap-2 mt-1">
                      {kitap.tur && (
                        <span className="text-[11px] px-2 py-0.5 bg-indigo-100 text-indigo-700 rounded-full font-medium">
                          {kitap.tur}
                        </span>
                      )}
                      {kitap.puan > 0 && (
                        <span className="text-xs text-amber-400">
                          {'★'.repeat(kitap.puan)}{'☆'.repeat(5 - kitap.puan)}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <button
                      onClick={() => handleDurumDegistir(kitap.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                        kitap.okundumu ? 'bg-emerald-200 text-emerald-800 hover:bg-emerald-300' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {kitap.okundumu ? '✓ Okundu' : '🔄 Okunmadı'}
                    </button>
                    <button
                      onClick={() => handleDuzenleModu(kitap)}
                      className="px-3 py-1.5 bg-amber-100 text-amber-700 rounded-lg text-xs font-medium hover:bg-amber-200 transition-colors"
                    >
                      ✏️ Düzenle
                    </button>
                    <button
                      onClick={() => handleSil(kitap.id)}
                      className="px-3 py-1.5 bg-rose-100 text-rose-700 rounded-lg text-xs font-medium hover:bg-rose-200 transition-colors"
                    >
                      🗑️ Sil
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

export default App;
