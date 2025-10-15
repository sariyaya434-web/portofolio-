const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // mencegah reload halaman
    const name = form.name.value;
    const email = form.email.value;
    const message = form.message.value;

    if(name && email && message) {
        // Tampilkan notifikasi pesan terkirim
        formMessage.textContent = `Terima kasih ${name}, pesanmu telah terkirim! 📨`;
        formMessage.style.color = "green";
        form.reset(); // reset form
    } else {
        formMessage.textContent = "Mohon lengkapi semua kolom.";
        formMessage.style.color = "red";
    }
});
