document.addEventListener('DOMContentLoaded', function () {
    const inputJumlah = document.getElementById('jumlah');
    const tampilanTotal = document.getElementById('totalHarga');
    const ticketForm = document.getElementById('ticketForm');
    const paymentSection = document.getElementById('paymentSection');
    const receiptSection = document.getElementById('receiptSection');
    const btnConfirmPay = document.getElementById('btnConfirmPay');
    const hargaPerTiket = 25000;

    function updateTotal() {
        if (!inputJumlah || !tampilanTotal) return;
        const jumlahOrang = parseInt(inputJumlah.value, 10) || 0;
        const total = jumlahOrang > 0 ? jumlahOrang * hargaPerTiket : 0;
        tampilanTotal.textContent = 'Rp ' + total.toLocaleString('id-ID');
    }

    // Hitung saat mengetik maupun saat klik panah atas/bawah di input number
    if (inputJumlah) {
        inputJumlah.addEventListener('input', updateTotal);
        inputJumlah.addEventListener('change', updateTotal);
    }

    if (ticketForm) {
        ticketForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const metodeEl = document.getElementById('pembayaran');
            const payTotalEl = document.getElementById('payTotal');
            const qrisInfo = document.getElementById('qrisInfo');
            const bankInfo = document.getElementById('bankInfo');

            const metode = metodeEl ? metodeEl.value : '';
            const totalText = tampilanTotal ? tampilanTotal.textContent : 'Rp 0';

            ticketForm.classList.add('hidden');
            if (paymentSection) paymentSection.classList.remove('hidden');
            if (payTotalEl) payTotalEl.textContent = totalText;

            if (qrisInfo && bankInfo) {
                if (metode === 'QRIS') {
                    qrisInfo.classList.remove('hidden');
                    bankInfo.classList.add('hidden');
                } else {
                    bankInfo.classList.remove('hidden');
                    qrisInfo.classList.add('hidden');
                }
            }
        });
    }

    if (btnConfirmPay) {
        btnConfirmPay.addEventListener('click', function () {
            const nama = document.getElementById('nama')?.value || '';
            const email = document.getElementById('email')?.value || '';
            const hari = document.getElementById('hari')?.value || '';

            if (paymentSection) paymentSection.classList.add('hidden');
            if (receiptSection) receiptSection.classList.remove('hidden');

            const resNama = document.getElementById('resNama');
            const resEmail = document.getElementById('resEmail');
            const resHari = document.getElementById('resHari');

            if (resNama) resNama.textContent = nama;
            if (resEmail) resEmail.textContent = email;
            if (resHari) resHari.textContent = hari;
        });
    }

    const btnKembaliHome = document.querySelector('#receiptSection .btn-secondary');
    if (btnKembaliHome) {
        btnKembaliHome.textContent = 'Kembali ke Home';
        btnKembaliHome.removeAttribute('onclick');
        btnKembaliHome.addEventListener('click', function () {
            window.location.href = 'index.html';
        });
    }
});