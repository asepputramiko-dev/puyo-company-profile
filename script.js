document.getElementById('status').textcontent = 'sript aktif';
const SUPABASE_URL = 'https://gmswvalbzskeqzwuayju.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xnGcJrBQ0XJowsQZrrpjlg_F5cqQgRU';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const form = document.getElementById('contactForm');
const status = document.getElementById('status');

form.addEventListener('submit', async function (e) {
    e.preventDefault();
    status.textContent = 'Mengirim pesan...';

    const nama = document.getElementById('nama').value;
    const email = document.getElementById('email').value;
    const pesan = document.getElementById('pesan').value;

    const { error } = await db
        .from('pesan')
        .insert([{ nama, email, pesan }]);

    if (error) {
        status.textContent = 'Gagal: ' + error.message;
        console.error(error);
    } else {
        status.textContent = 'Pesan berhasil dikirim!';
        form.reset();
    }
});
