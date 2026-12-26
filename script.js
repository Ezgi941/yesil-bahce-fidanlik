// Ayların isimleri
const aylar = [
    "Ocak", "Şubat", "Mart", "Nisan",
    "Mayıs", "Haziran", "Temmuz", "Ağustos",
    "Eylül", "Ekim", "Kasım", "Aralık"
];

// İçinde bulunduğumuz ayı bul
const simdikiTarih = new Date();
const buAy = aylar[simdikiTarih.getMonth()];

// Takvimdeki ay kartlarını bul
const ayKartlari = document.querySelectorAll(".ay-karti");

// İçinde bulunduğumuz ayı işaretle
ayKartlari.forEach(function(kart) {

    const baslik = kart.querySelector("h3");

    if (baslik.textContent.trim() === buAy) {

        kart.classList.add("aktif-ay");

        const etiket = document.createElement("p");
        etiket.textContent = "İçinde Bulunduğumuz Ay";
        etiket.classList.add("ay-etiketi");

        kart.appendChild(etiket);
    }

});