document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('btn-contact');
    const nama = document.getElementById('nama').innerText;

    btn.addEventListener('click', () => {
        const jam = new Date().getHours();
        let ucapan = "";

        if (jam < 12) ucapan = "Selamat Pagi";
        else if (jam < 18) ucapan = "Selamat Siang";
        else ucapan = "Selamat Malam";

        alert(`${ucapan}! Terima kasih sudah berkunjung ke profil ${nama}.`);
    });
});