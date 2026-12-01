const dateElement = document.getElementById('current-date');

const today = new Date();

const options = {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
};

dateElement.textContent = today.toLocaleDateString('id-ID', options);


// ==============================
// MODAL TAMBAH BARANG
// ==============================

const addModal = document.getElementById('addModal');
const addItemForm = document.getElementById('addItemForm');

// Membuka modal
function openAddModal() {
    addModal.classList.add('active');
}

// Menutup modal
function closeAddModal() {
    addModal.classList.remove('active');
    addItemForm.reset();
}

// Menutup modal ketika klik area luar
addModal.addEventListener('click', function (event) {
    if (event.target === addModal) {
        closeAddModal();
    }
});

// Menutup modal dengan tombol Escape
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && addModal.classList.contains('active')) {
        closeAddModal();
    }
});

// ==============================
// PROSES TAMBAH BARANG
// ==============================

addItemForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const nama = document.getElementById('itemName').value.trim();
    const kategori = document.getElementById('itemCategory').value;
    const stok = Number(document.getElementById('itemStock').value);
    const satuan = document.getElementById('itemUnit').value;
    const minimum = Number(document.getElementById('itemMinStock').value);
    const harga = Number(document.getElementById('itemPrice').value);

    if (stok < 0 || minimum < 0 || harga < 0) {
        alert('Data tidak boleh bernilai negatif!');
        return;
    }

    const tbody = document.getElementById('stock-table-body');

    if (!tbody) {
        alert('Tabel stok tidak ditemukan!');
        return;
    }

    // Membuat kode barang otomatis
    const kode = 'BRG-' + String(tbody.rows.length + 1).padStart(3, '0');

    // Menentukan status stok
    let status = 'Tersedia';
    let statusClass = 'safe';

    if (stok === 0) {
        status = 'Stok Habis';
        statusClass = 'empty-stock';
    } else if (stok <= minimum) {
        status = 'Stok Menipis';
        statusClass = 'low-stock';
    }

    // Membuat baris baru
    const row = document.createElement('tr');

    // Kolom nama barang
    const nameCell = document.createElement('td');

    const productInfo = document.createElement('div');
    productInfo.className = 'product-info';

    const productImage = document.createElement('div');
    productImage.className = 'product-image laptop';

    const icon = document.createElement('i');
    icon.className = 'fa-solid fa-mug-hot';

    productImage.appendChild(icon);

    const productText = document.createElement('div');

    const productName = document.createElement('strong');
    productName.textContent = nama;

    const productCategory = document.createElement('span');
    productCategory.textContent = kategori;

    productText.appendChild(productName);
    productText.appendChild(productCategory);

    productInfo.appendChild(productImage);
    productInfo.appendChild(productText);
    nameCell.appendChild(productInfo);

    // Kolom lainnya
    const columns = [
        kode,
        kategori,
        stok + ' ' + satuan,
        minimum + ' ' + satuan,
        'Rp ' + harga.toLocaleString('id-ID')
    ];

    row.appendChild(nameCell);

    columns.forEach(function (value) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.appendChild(cell);
    });

    // Kolom status
    const statusCell = document.createElement('td');

    const statusBadge = document.createElement('span');
    statusBadge.className = 'status-badge ' + statusClass;
    statusBadge.textContent = status;

    statusCell.appendChild(statusBadge);
    row.appendChild(statusCell);

    // Masukkan barang baru ke urutan paling atas
    tbody.prepend(row);

    // Tutup modal
    closeAddModal();

    // Notifikasi sederhana
    alert('Barang berhasil ditambahkan!');
});

// ==============================
// USER DROPDOWN & LOGOUT
// ==============================

function initUserMenu() {
    const menuButton = document.getElementById("userMenuButton");
    const dropdown = document.getElementById("userDropdown");
    const logoutButton = document.getElementById("logoutButton");

    if (!menuButton || !dropdown || !logoutButton) {
        console.error("Elemen menu logout tidak ditemukan!");
        return;
    }

    menuButton.addEventListener("click", function (event) {
        event.preventDefault();
        event.stopPropagation();

        dropdown.classList.toggle("show");
    });

    document.addEventListener("click", function () {
        dropdown.classList.remove("show");
    });

    dropdown.addEventListener("click", function (event) {
        event.stopPropagation();
    });

    logoutButton.addEventListener("click", function () {
        const yakin = confirm("Apakah kamu yakin ingin logout?");

        if (yakin) {
            window.location.href = "logout.php";
        }
    });
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUserMenu);
} else {
    initUserMenu();
}