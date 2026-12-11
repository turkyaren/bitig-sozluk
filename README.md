# Bitig — Akıllı Frekanslı Kişisel Dil Sözlüğü

**Bitig**, eski Türkçede "yazılı eser, kitap, kayıt" anlamına gelen kelimeden ilham alınarak geliştirilmiş; React ve Bootstrap 5 tabanlı, modern ve kullanıcı dostu bir dijital kelime defteri uygulamasıdır.

Bu uygulamanın yapılma **amacı**, anadili Türkçe olan kişilerin de zorlanmadan kullanabileceği bir platform bulunmasıdır. İleride arayüz dilini değiştirme özelliği de eklenecektir.

## Öne Çıkan Özellikler

* **Akıllı Frekans (Tekrar) Algoritması:** Kullanıcı yeni bir kelime eklemek istediğinde sistem seçili dil klasöründe kelimenin daha önce eklenip eklenmediğini kontrol eder. Kelime zaten kayıtlıysa yeni bir kart oluşturmak yerine mevcut kartın **tekrar sayısını (frekansını) 1 artırır** ve en sık tekrar edilen kelimeleri otomatik olarak en üste taşır.
* **3 Aşamalı Kart Sistemi:** Kartlara ilk bakışta yalnızca hedef kelime görünür. Karta 1. tıklamada varsa **okunuşu**, 2. tıklamada **Türkçe anlamı** açılır.
* **Kişiselleştirilebilir Dil Klasörleri:** Kullanıcı kendi dil veya konu klasörlerini oluşturabilir, silebilir ve kelimeleri kart altındaki menüden klasörler arasında tek tıkla taşıyabilir.
* **Tam CRUD ve Kalıcı Hafıza (`LocalStorage`):** Kelime ekleme, listeleme, düzenleme ve silme işlemleri tarayıcı hafızasında kalıcı olarak saklanır; sayfa yenilendiğinde veriler kaybolmaz.
* **Light & Dark Mode Desteği:** Dengeli lavanta ve gece moru tonlarında hazırlanmış aydınlık ve karanlık tema seçenekleri sunar.

## Kullanılan Teknolojiler

* **React (Vite)**
* **Bootstrap 5**
* **CSS3 (Custom Properties / Variables)**
* **LocalStorage API**

## Proje Klasör Yapısı

```text
src/
├── Components/
│   ├── KelimeKarti.jsx
│   └── YeniKelime.jsx
├── Interfaces/
│   └── KelimeModeli.js
├── Pages/
│   └── Anasayfa.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## Ekran Görüntüleri

### Karanlık Mod & Kelime Ekleme Akışı
![Dark Mode](screenshots/dark-mode.png)

### Aydınlık Mod Görünümü
![Light Mode](screenshots/light-mode.png)

### Frekans Artışı ve Önem Sıralaması
![Frekans Özelliği](screenshots/frekans-ozelligi.png)

## Kurulum ve Çalıştırma

Projeyi yerel ortamınızda çalıştırmak için:

```bash
npm install
npm run dev
```
