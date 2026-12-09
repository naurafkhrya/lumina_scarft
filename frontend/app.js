const API_URL = 'http://localhost:3000/api';
const ADMIN_WA_NUMBER = '6281234567890';

// Konfigurasi akun admin terpisah (tidak dicampur dengan daftar pengguna biasa)
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'lumina123',
  role: 'admin'
};

// Data Cadangan (Fallback) lengkap dengan variasi foto lokal agar produk terlaris berbeda-beda
const DEFAULT_PRODUCTS = [
  { id: 1, name: 'Segi Empat Voal Premium', category: 'Segi Empat', sub_category: 'Segi Empat Voal', color: 'Cream, Dusty Pink, Mocca, Sage', price: 20000, stock: 45, description: 'Bahan voal ultrafine lembut, mudah dibentuk, tegak di dahi, dan adem dipakai seharian.', image_url: 'images/Segi_Empat_Voal_Premium.jpeg', badge: 'Best Seller', rating: 4.9, sold_count: 128 },
  { id: 2, name: 'Segi Empat Polycotton Bella', category: 'Segi Empat', sub_category: 'Segi Empat Polycotton', color: 'Beige, Nude, Hitam, Mocca', price: 15000, stock: 60, description: 'Polycotton halus dengan serat rapat, jatuh rapi, ringan, dan cocok untuk aktivitas harian.', image_url: 'images/Segi_Empat_Polycotton_Bella.jpeg', badge: 'Best Seller', rating: 4.8, sold_count: 210 },
  { id: 3, name: 'Segi Empat Katun Paris Jadul', category: 'Segi Empat', sub_category: 'Segi Empat Katun Paris', color: 'Cream, Putih, Dusty Pink, Abu Muda', price: 19000, stock: 80, description: 'Katun Paris klasik yang ringan, adem, menyerap keringat, dan nyaman.', image_url: 'images/Segi_Empat_Katun_Paris_Jadul.jpeg', badge: 'New Arrival', rating: 4.7, sold_count: 95 },
  { id: 4, name: 'Pashmina Viscose Shawl', category: 'Pashmina', sub_category: 'Pashmina Viscose', color: 'Beige, Dusty Pink, Olive, Mocca', price: 35000, stock: 35, description: 'Pashmina bahan viscose premium dengan tekstur lembut, flowy, dan tidak licin.', image_url: 'images/Pashmina_Viscose_Shawl.jpeg', badge: 'New Arrival', rating: 4.9, sold_count: 64 },
  { id: 5, name: 'Pashmina Kaos Rayon', category: 'Pashmina', sub_category: 'Pashmina Kaos', color: 'Hitam, Mocca, Cream, Grey', price: 30000, stock: 50, description: 'Bahan kaos rayon super stretch, dingin di kulit, mengikuti bentuk wajah.', image_url: 'images/Pashmina_Kaos_Rayon.jpeg', badge: 'Best Seller', rating: 4.9, sold_count: 150 },
  { id: 6, name: 'Pashmina Silk Satin', category: 'Pashmina', sub_category: 'Pashmina Silk', color: 'Champagne, Dusty Pink, Rose Gold, Sage', price: 40000, stock: 25, description: 'Pashmina silk dengan kilau doff elegan, bagian dalam matte sehingga tidak licin.', image_url: 'images/Pashmina_Silk_Satin.jpeg', badge: 'New Arrival', rating: 5.0, sold_count: 42 },
  { id: 7, name: 'Pashmina Ceruty Babydoll', category: 'Pashmina', sub_category: 'Pashmina Ceruty Babydoll', color: 'Cream, Beige, Nude, Hitam', price: 35000, stock: 55, description: 'Ceruty babydoll bertekstur pasir halus, jatuh anggun, dan mudah dikreasikan.', image_url: 'images/Pashmina_Ceruty_Babydoll.jpeg', badge: 'Best Seller', rating: 4.8, sold_count: 175 },
  { id: 8, name: 'Bergo Berpad Daily', category: 'Bergo', sub_category: 'Bergo Berpad', color: 'Mocca, Hitam, Navy, Dusty Pink', price: 30000, stock: 40, description: 'Bergo instan dengan busa pad antem yang membentuk wajah tampak tirus.', image_url: 'images/Bergo_Berpad_Daily.jpeg', badge: null, rating: 4.8, sold_count: 88 },
  { id: 9, name: 'Bergo Non-Pad Melayu', category: 'Bergo', sub_category: 'Bergo Non-Pad', color: 'Cream, Beige, Mocca, Cokelat Susu', price: 25000, stock: 50, description: 'Bergo tanpa pad dengan jahitan rapi di bagian wajah, praktis dipakai langsung rapi.', image_url: 'images/Bergo_Non-Pad_Melayu.jpeg', badge: 'New Arrival', rating: 4.7, sold_count: 73 },
  { id: 10, name: 'Bergo Rayon Instan Bandana', category: 'Bergo', sub_category: 'Bergo Sport', color: 'Hitam, Abu Tua, Navy, Dusty Pink', price: 35000, stock: 38, description: 'Bergo tanpa pad, menyerap keringat dengan cepat dan tetap rapi.', image_url: 'images/Bergo_Rayon_Instant_Bandana.jpeg', badge: 'New Arrival', rating: 4.9, sold_count: 51 },
  { id: 11, name: 'Bergo Bertali & Zipper', category: 'Bergo', sub_category: 'Bergo Bertali / Zipper', color: 'Beige, Mocca, Hitam, Dusty Pink', price: 33000, stock: 30, description: 'Dilengkapi tali belakang dan resleting dagu fleksibel.', image_url: 'images/Bergo_Bertali_Zipper.jpeg', badge: null, rating: 4.9, sold_count: 39 },
];

let products = [];
let orders = [];
let expenses = [];
let cart = JSON.parse(localStorage.getItem('lumina_cart')) || [];
let users = JSON.parse(localStorage.getItem('lumina_users')) || [];
let currentUser = JSON.parse(sessionStorage.getItem('lumina_current_user')) || null;
let currentRole = sessionStorage.getItem('lumina_role') || null; // 'user' | 'admin' | null
let isAdminLoggedIn = sessionStorage.getItem('lumina_admin') === 'true';
let isUserLoggedIn = Boolean(currentUser);

// Format Rupiah
function formatRupiah(num) {
  return 'Rp' + Number(num).toLocaleString('id-ID');
}

// Inisialisasi Aplikasi
document.addEventListener('DOMContentLoaded', async () => {
  await fetchAllData();
  updateCartUI();
  updateActiveUserUI();

  // Pengaturan Tampilan Awal Berdasarkan Peran Sesi
  if (isAdminLoggedIn && currentRole === 'admin') {
    switchView('admin');
  } else if (isUserLoggedIn && currentUser && currentRole === 'user') {
    switchView('home');
  } else {
    switchView('auth');
  }
});

async function fetchAllData() {
  try {
    const [prodRes, ordRes, expRes] = await Promise.all([
      fetch(`${API_URL}/products`),
      fetch(`${API_URL}/orders`),
      fetch(`${API_URL}/expenses`)
    ]);
    const fetchedProducts = await prodRes.json();
    products = fetchedProducts.length > 0 ? fetchedProducts : DEFAULT_PRODUCTS;
    orders = await ordRes.json();
    expenses = await expRes.json();
  } catch (error) {
    console.warn('Backend tidak terhubung, menggunakan data produk lokal.');
    products = DEFAULT_PRODUCTS;
  }

  renderHomeSections();
  renderCatalog();
  renderOrderHistory();
  if (isAdminLoggedIn) renderAdminDashboard();
}

// ==================== REGISTRASI & LOGIN AKUN PENGGUNA ====================
function switchAuthMode(mode) {
  const loginForm = document.getElementById('userLoginForm');
  const regForm = document.getElementById('userRegisterForm');
  const tabLogin = document.getElementById('authTab-login');
  const tabReg = document.getElementById('authTab-register');

  if (mode === 'register') {
    loginForm?.classList.add('hidden');
    regForm?.classList.remove('hidden');
    tabReg?.classList.add('bg-white', 'text-espresso', 'shadow-xs');
    tabReg?.classList.remove('text-mocha');
    tabLogin?.classList.remove('bg-white', 'text-espresso', 'shadow-xs');
    tabLogin?.classList.add('text-mocha');
  } else {
    regForm?.classList.add('hidden');
    loginForm?.classList.remove('hidden');
    tabLogin?.classList.add('bg-white', 'text-espresso', 'shadow-xs');
    tabLogin?.classList.remove('text-mocha');
    tabReg?.classList.remove('bg-white', 'text-espresso', 'shadow-xs');
    tabReg?.classList.add('text-mocha');
  }
}

function handleUserRegister(e) {
  e.preventDefault();
  const name = document.getElementById('regName').value.trim();
  const username = document.getElementById('regUsername').value.trim().toLowerCase();
  const email = document.getElementById('regEmail').value.trim().toLowerCase();
  const phone = document.getElementById('regPhone').value.trim();
  const password = document.getElementById('regPassword').value;

  if (username === ADMIN_CREDENTIALS.username.toLowerCase()) {
    return alert('Username ini khusus untuk admin. Silakan pilih username lain.');
  }

  const isDuplicate = users.some(u => u.username === username || u.email === email);
  if (isDuplicate) {
    return alert('Username atau email sudah terdaftar! Silakan gunakan yang lain atau masuk ke akun Anda.');
  }

  const newUser = {
    id: Date.now(),
    name,
    username,
    email,
    phone,
    password,
    role: 'user'
  };

  users.push(newUser);
  localStorage.setItem('lumina_users', JSON.stringify(users));

  alert('Pendaftaran akun berhasil! Silakan login menggunakan email/username dan password Anda.');
  document.getElementById('userRegisterForm').reset();
  document.getElementById('loginIdentifier').value = email;
  switchAuthMode('login');
}

function handleUserLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById('loginIdentifier').value.trim().toLowerCase();
  const password = document.getElementById('loginPassword').value;

  if (identifier === ADMIN_CREDENTIALS.username.toLowerCase()) {
    return alert('Akun admin tidak masuk melalui halaman login pengguna.');
  }

  const matchedUser = users.find(
    u =>
      (u.email.toLowerCase() === identifier || u.username.toLowerCase() === identifier) &&
      u.password === password &&
      (u.role === 'user' || !u.role)
  );

  if (!matchedUser) {
    return alert('Akun tidak ditemukan atau password salah! Jika belum punya akun, klik "Daftar Akun Baru".');
  }

  isAdminLoggedIn = false;
  sessionStorage.removeItem('lumina_admin');

  currentUser = {
    id: matchedUser.id,
    name: matchedUser.name,
    username: matchedUser.username,
    email: matchedUser.email,
    phone: matchedUser.phone || '',
    role: 'user'
  };
  currentRole = 'user';
  isUserLoggedIn = true;

  sessionStorage.setItem('lumina_role', 'user');
  sessionStorage.setItem('lumina_current_user', JSON.stringify(currentUser));

  document.getElementById('userLoginForm').reset();
  updateActiveUserUI();
  renderOrderHistory();
  switchView('home');
}

function updateActiveUserUI() {
  const badge = document.getElementById('activeUserBadge');
  if (badge) {
    if (currentUser && currentRole === 'user') {
      badge.innerText = `Hai, ${currentUser.name}`;
      badge.classList.remove('hidden');
    } else if (isAdminLoggedIn && currentRole === 'admin') {
      badge.innerText = 'Mode Admin';
      badge.classList.remove('hidden');
    } else {
      badge.innerText = '';
      badge.classList.add('hidden');
    }
  }

  const buyerNameInput = document.getElementById('buyerName');
  const buyerPhoneInput = document.getElementById('buyerPhone');
  if (currentUser && buyerNameInput && !buyerNameInput.value) {
    buyerNameInput.value = currentUser.name;
  }
  if (currentUser && currentUser.phone && buyerPhoneInput && !buyerPhoneInput.value) {
    buyerPhoneInput.value = currentUser.phone;
  }
}

// Navigasi Halaman
function switchView(viewName) {
  if (viewName === 'admin' && !isAdminLoggedIn) {
    alert('Akses ditolak. Silakan login melalui portal admin terlebih dahulu.');
    openAdminModal();
    return;
  }

  ['auth', 'home', 'catalog', 'detail', 'history', 'about', 'admin'].forEach(v => {
    const viewEl = document.getElementById(`view-${v}`);
    if (viewEl) viewEl.classList.add('hidden');
  });

  const targetView = document.getElementById(`view-${viewName}`);
  if (targetView) targetView.classList.remove('hidden');

  // Sembunyikan atau tampilkan Header Navbar Utama
  const mainHeader = document.getElementById('mainHeader');
  if (mainHeader) {
    mainHeader.classList.toggle('hidden', viewName === 'auth');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function scrollToCategories() {
  switchView('home');
  setTimeout(() => {
    const catSection = document.getElementById('section-categories');
    if (catSection) catSection.scrollIntoView({ behavior: 'smooth' });
  }, 100);
}

function filterByMainCategory(cat) {
  switchView('catalog');
  const filterCat = document.getElementById('filterCategory');
  if (filterCat) filterCat.value = cat;
  renderCatalog();
}

function handleNavSearch(val) {
  switchView('catalog');
  const searchInput = document.getElementById('catalogSearch');
  if (searchInput) searchInput.value = val;
  renderCatalog();
}

// ==================== RENDER CARD PRODUK (UNTUK HOME & KATALOG) ====================
function createProductCard(p) {
  const colors = p.color ? p.color.split(',').map(c => c.trim()) : [];
  const badgeHtml = p.badge
    ? `<span class="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold ${
        p.badge === 'Best Seller' ? 'bg-dustyDark text-white' : 'bg-espresso text-white'
      }">${p.badge}</span>`
    : '';

  return `
    <div class="group bg-white rounded-2xl border border-beige overflow-hidden shadow-xs hover:shadow-lg transition duration-300 flex flex-col">
      <div class="relative aspect-[4/5] overflow-hidden bg-beige/40">
        ${badgeHtml}
        <img src="${p.image_url}" alt="${p.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between text-[11px] text-mocha">
            <span>${p.category}</span>
            <span>★ ${p.rating} (${p.sold_count} terjual)</span>
          </div>
          <h3 class="font-bold text-base text-espresso mt-1 line-clamp-1">${p.name}</h3>
          <p class="text-dustyDark font-bold text-base mt-0.5">${formatRupiah(p.price)}</p>
          <p class="text-[11px] text-mocha mt-1">Warna: ${colors.slice(0, 3).join(', ')}</p>
        </div>
        <div class="grid grid-cols-2 gap-2 pt-2">
          <button onclick="openProductDetail(${p.id})" class="py-2 px-3 rounded-xl border border-beige text-xs font-semibold hover:border-dustyDark transition">
            Lihat Detail
          </button>
          <button onclick="quickAddToCart(${p.id})" ${p.stock <= 0 ? 'disabled' : ''}
            class="py-2 px-3 rounded-xl bg-dustyDark text-white text-xs font-semibold hover:bg-espresso transition disabled:opacity-40">
            ${p.stock > 0 ? '+ Keranjang' : 'Stok Habis'}
          </button>
        </div>
      </div>
    </div>
  `;
}

function renderHomeSections() {
  const bestSellers = products.filter(p => p.badge === 'Best Seller').slice(0, 4);
  const bestSellerGrid = document.getElementById('bestSellerGrid');
  if (bestSellerGrid) bestSellerGrid.innerHTML = bestSellers.map(createProductCard).join('');
}

// ==================== RENDER KATALOG DALAM BENTUK CARD GRID ====================
function renderCatalog() {
  const queryElem = document.getElementById('catalogSearch');
  const catElem = document.getElementById('filterCategory');
  const colorElem = document.getElementById('filterColor');
  const sortElem = document.getElementById('sortOrder');

  const query = queryElem ? queryElem.value.toLowerCase() : '';
  const cat = catElem ? catElem.value : 'ALL';
  const color = colorElem ? colorElem.value.toLowerCase() : 'all';
  const sort = sortElem ? sortElem.value : 'default';

  let filtered = products.filter(p => {
    const matchName = p.name.toLowerCase().includes(query) || (p.sub_category && p.sub_category.toLowerCase().includes(query));
    const matchCat = cat === 'ALL' || p.category === cat;
    const matchColor = color === 'all' || (p.color && p.color.toLowerCase().includes(color));
    const matchPrice = Number(p.price) <= 45000;
    return matchName && matchCat && matchColor && matchPrice;
  });

  if (sort === 'price_asc') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'bestseller') filtered.sort((a, b) => b.sold_count - a.sold_count);

  const grid = document.getElementById('catalogGrid');
  if (!grid) return;

  grid.innerHTML = filtered.length
    ? filtered.map(createProductCard).join('')
    : `<p class="col-span-full text-center py-12 text-mocha">Produk tidak ditemukan. Coba ubah kata kunci atau filter.</p>`;
}

// ==================== DETAIL PRODUK ====================
function openProductDetail(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;

  const colors = p.color ? p.color.split(',').map(c => c.trim()) : ['Default'];
  const container = document.getElementById('productDetailContainer');
  if (container) {
    container.innerHTML = `
      <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-beige/40 border border-beige">
        <img src="${p.image_url}" alt="${p.name}" class="w-full h-full object-cover" />
      </div>
      <div class="space-y-6 flex flex-col justify-between">
        <div class="space-y-3">
          <span class="px-3 py-1 rounded-full bg-beige text-xs font-semibold text-mocha">${p.category} • ${p.sub_category}</span>
          <h1 class="font-serif text-3xl font-bold text-espresso">${p.name}</h1>
          <p class="text-2xl font-bold text-dustyDark">${formatRupiah(p.price)}</p>
          <div class="flex items-center gap-2 text-sm text-mocha">
            <span class="text-amber-400">★ ${p.rating}</span>
            <span>•</span>
            <span>Terjual ${p.sold_count} pcs</span>
            <span>•</span>
            <span>Stok: ${p.stock} pcs</span>
          </div>
          <p class="text-sm text-mocha leading-relaxed pt-2">${p.description}</p>
          
          <div class="space-y-2 pt-2">
            <label class="block text-xs font-semibold text-mocha">Pilih Warna:</label>
            <select id="detailColorSelect" class="w-full px-4 py-2.5 rounded-xl border border-beige bg-white text-sm">
              ${colors.map(c => `<option value="${c}">${c}</option>`).join('')}
            </select>
          </div>

          <div class="space-y-2">
            <label class="block text-xs font-semibold text-mocha">Jumlah:</label>
            <input type="number" id="detailQtyInput" value="1" min="1" max="${p.stock}" class="w-full px-4 py-2.5 rounded-xl border border-beige bg-white text-sm" />
          </div>
        </div>

        <div class="flex gap-4 pt-4">
          <button onclick="addFromDetail(${p.id}, false)" class="flex-1 py-3.5 rounded-full border border-dustyDark text-dustyDark font-semibold text-sm hover:bg-dustyDark/10 transition">
            + Keranjang
          </button>
          <button onclick="addFromDetail(${p.id}, true)" class="flex-1 py-3.5 rounded-full bg-dustyDark text-white font-semibold text-sm hover:bg-espresso transition shadow-md">
            Beli Sekarang
          </button>
        </div>
      </div>
    `;
  }

  const relatedContainer = document.getElementById('relatedProductsGrid');
  if (relatedContainer) {
    const related = products.filter(item => item.category === p.category && item.id !== p.id).slice(0, 4);
    relatedContainer.innerHTML = related.map(createProductCard).join('');
  }

  switchView('detail');
}

// ==================== KERANJANG & CHECKOUT ====================
function quickAddToCart(id) {
  const p = products.find(item => item.id === id);
  if (!p || p.stock <= 0) return;
  const defaultColor = p.color ? p.color.split(',')[0].trim() : 'Default';
  addItemToCart(p, defaultColor, 1);
  toggleCart(true);
}

function addFromDetail(id, openCheckout) {
  const p = products.find(item => item.id === id);
  const colorSelect = document.getElementById('detailColorSelect');
  const qtyInput = document.getElementById('detailQtyInput');
  const color = colorSelect ? colorSelect.value : 'Default';
  const qty = qtyInput ? parseInt(qtyInput.value) || 1 : 1;
  addItemToCart(p, color, qty);
  if (openCheckout) toggleCart(true);
  else alert('Produk berhasil ditambahkan ke keranjang!');
}

function addItemToCart(product, selectedColor, qty) {
  const existing = cart.find(item => item.id === product.id && item.selectedColor === selectedColor);
  if (existing) {
    existing.qty = Math.min(existing.qty + qty, product.stock);
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      image_url: product.image_url,
      selectedColor,
      qty
    });
  }
  saveCart();
}

function updateCartQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
}

function saveCart() {
  localStorage.setItem('lumina_cart', JSON.stringify(cart));
  updateCartUI();
}

function updateCartUI() {
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const badgeElem = document.getElementById('cartBadge');
  const totalElem = document.getElementById('cartTotalAmount');
  if (badgeElem) badgeElem.innerText = totalItems;
  if (totalElem) totalElem.innerText = formatRupiah(totalAmount);

  const container = document.getElementById('cartItemsContainer');
  if (!container) return;

  if (!cart.length) {
    container.innerHTML = `<p class="text-center text-sm text-mocha py-12">Keranjang belanjamu masih kosong.</p>`;
    return;
  }

  container.innerHTML = cart.map((item, idx) => `
    <div class="flex gap-3 bg-white p-3 rounded-2xl border border-beige">
      <img src="${item.image_url}" class="w-16 h-20 rounded-xl object-cover" />
      <div class="flex-1">
        <h4 class="font-bold text-xs">${item.name}</h4>
        <p class="text-[11px] text-mocha">Warna: ${item.selectedColor}</p>
        <p class="text-xs font-bold text-dustyDark mt-1">${formatRupiah(item.price * item.qty)}</p>
        <div class="flex items-center gap-2 mt-2">
          <button onclick="updateCartQty(${idx}, -1)" class="w-6 h-6 rounded-full bg-beige text-xs font-bold">-</button>
          <span class="text-xs font-semibold">${item.qty}</span>
          <button onclick="updateCartQty(${idx}, 1)" class="w-6 h-6 rounded-full bg-beige text-xs font-bold">+</button>
        </div>
      </div>
    </div>
  `).join('');
}

function toggleCart(show) {
  const drawer = document.getElementById('cartDrawer');
  if (drawer) drawer.classList.toggle('hidden', !show);
}

async function submitCheckout(e) {
  e.preventDefault();
  if (!cart.length) return alert('Keranjang belanja masih kosong!');

  const payload = {
    user_email: currentUser ? currentUser.email : null,
    buyer_name: document.getElementById('buyerName').value,
    phone: document.getElementById('buyerPhone').value,
    address: document.getElementById('buyerAddress').value,
    payment_method: document.getElementById('paymentMethod').value,
    notes: document.getElementById('orderNotes').value,
    total_amount: cart.reduce((sum, i) => sum + i.price * i.qty, 0),
    items: cart
  };

  try {
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const data = await res.json();

    const itemLines = cart.map(i => `- ${i.name} (${i.selectedColor}) x${i.qty} = ${formatRupiah(i.price * i.qty)}`).join('%0A');
    const waText = `Halo Admin *Lumina Scarf*, saya ingin konfirmasi pesanan:%0A%0A*Kode:* ${data.order_code || 'BARU'}%0A*Nama:* ${payload.buyer_name}%0A*Alamat:* ${payload.address}%0A*Pembayaran:* ${payload.payment_method}%0A%0A*Detail Pesanan:*%0A${itemLines}%0A%0A*Total Bayar:* ${formatRupiah(payload.total_amount)}`;

    cart = [];
    saveCart();
    toggleCart(false);
    document.getElementById('checkoutForm').reset();
    await fetchAllData();

    window.open(`https://wa.me/${ADMIN_WA_NUMBER}?text=${waText}`, '_blank');
  } catch (err) {
    alert('Gagal memproses pesanan. Pastikan backend & MySQL aktif.');
  }
}

// ==================== RIWAYAT PESANAN ====================
function renderOrderHistory() {
  const container = document.getElementById('orderHistoryList');
  if (!container) return;

  const userOrders = currentUser
    ? orders.filter(o =>
        (o.user_email && o.user_email.toLowerCase() === currentUser.email.toLowerCase()) ||
        (o.buyer_name && o.buyer_name.toLowerCase() === currentUser.name.toLowerCase())
      )
    : orders;

  if (!userOrders.length) {
    container.innerHTML = `<p class="text-sm text-mocha">Belum ada riwayat transaksi untuk akun ini.</p>`;
    return;
  }

  container.innerHTML = userOrders.map(o => `
    <div class="bg-white p-5 rounded-2xl border border-beige flex flex-col sm:flex-row justify-between gap-4">
      <div class="space-y-1">
        <div class="flex items-center gap-2">
          <span class="font-bold text-sm">${o.order_code}</span>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-beige">${o.status}</span>
        </div>
        <p class="text-xs text-mocha">Pemesan: <strong>${o.buyer_name}</strong> (${o.phone})</p>
        <p class="text-xs text-mocha">Produk: ${(o.items || []).map(i => `${i.product_name} (${i.selected_color}) x${i.quantity}`).join(', ')}</p>
      </div>
      <div class="text-left sm:text-right">
        <p class="text-xs text-mocha">Total Pembayaran</p>
        <p class="font-bold text-base text-dustyDark">${formatRupiah(o.total_amount)}</p>
      </div>
    </div>
  `).join('');
}

// ==================== ADMIN DASHBOARD ====================
function openAdminModal() {
  if (isAdminLoggedIn && currentRole === 'admin') {
    switchView('admin');
    renderAdminDashboard();
  } else {
    const modal = document.getElementById('adminLoginModal');
    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  }
}

function closeAdminModal() {
  const modal = document.getElementById('adminLoginModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function handleAdminLogin(e) {
  e.preventDefault();
  const u = document.getElementById('adminUser').value.trim();
  const p = document.getElementById('adminPass').value;

  const isNormalUser = users.some(
    usr => usr.username.toLowerCase() === u.toLowerCase() || usr.email.toLowerCase() === u.toLowerCase()
  );
  if (isNormalUser && u.toLowerCase() !== ADMIN_CREDENTIALS.username.toLowerCase()) {
    return alert('Akun ini adalah akun pengguna biasa, bukan akun admin.');
  }

  if (u === ADMIN_CREDENTIALS.username && p === ADMIN_CREDENTIALS.password) {
    currentUser = null;
    isUserLoggedIn = false;
    sessionStorage.removeItem('lumina_current_user');

    isAdminLoggedIn = true;
    currentRole = 'admin';
    sessionStorage.setItem('lumina_admin', 'true');
    sessionStorage.setItem('lumina_role', 'admin');

    document.getElementById('adminUser').value = '';
    document.getElementById('adminPass').value = '';
    closeAdminModal();
    updateActiveUserUI();
    switchView('admin');
    renderAdminDashboard();
  } else {
    alert('Username atau password salah!');
  }
}

function logoutAdmin() {
  isAdminLoggedIn = false;
  currentRole = null;
  sessionStorage.removeItem('lumina_admin');
  sessionStorage.removeItem('lumina_role');
  updateActiveUserUI();
  switchView('auth');
}

// Tombol Keluar Akun Pengguna / User
function logoutUser() {
  currentUser = null;
  currentRole = null;
  isUserLoggedIn = false;
  isAdminLoggedIn = false;
  sessionStorage.removeItem('lumina_current_user');
  sessionStorage.removeItem('lumina_admin');
  sessionStorage.removeItem('lumina_role');
  updateActiveUserUI();
  switchAuthMode('login');
  switchView('auth');
}

function switchAdminTab(tab) {
  ['orders', 'products', 'expenses'].forEach(t => {
    const tabElem = document.getElementById(`adminTab-${t}`);
    const btnElem = document.getElementById(`tabBtn-${t}`);
    if (tabElem) tabElem.classList.add('hidden');
    if (btnElem) btnElem.classList.remove('border-b-2', 'border-dustyDark', 'text-dustyDark');
  });
  const activeTab = document.getElementById(`adminTab-${tab}`);
  const activeBtn = document.getElementById(`tabBtn-${tab}`);
  if (activeTab) activeTab.classList.remove('hidden');
  if (activeBtn) activeBtn.classList.add('border-b-2', 'border-dustyDark', 'text-dustyDark');
}

async function renderAdminDashboard() {
  try {
    const finRes = await fetch(`${API_URL}/finance/summary`);
    const fin = await finRes.json();
    document.getElementById('statIncome').innerText = formatRupiah(fin.total_income);
    document.getElementById('statExpense').innerText = formatRupiah(fin.total_expense);
    document.getElementById('statProfit').innerText = formatRupiah(fin.net_profit);
    document.getElementById('statSold').innerText = `${fin.total_sold} pcs`;
    document.getElementById('statTopProduct').innerText = fin.top_product;
  } catch (e) {}

  const ordersTable = document.getElementById('adminOrdersTable');
  if (ordersTable) {
    ordersTable.innerHTML = orders.map(o => `
      <tr>
        <td class="p-4"><strong>${o.order_code}</strong><br><span class="text-xs text-mocha">${o.payment_method}</span></td>
        <td class="p-4"><strong>${o.buyer_name}</strong><br><span class="text-xs text-mocha">${o.phone} • ${o.address}</span></td>
        <td class="p-4 text-xs">${(o.items || []).map(i => `${i.product_name} (${i.selected_color}) x${i.quantity}`).join('<br>')}</td>
        <td class="p-4 font-bold text-dustyDark">${formatRupiah(o.total_amount)}</td>
        <td class="p-4">
          <select onchange="updateOrderStatus(${o.id}, this.value)" class="px-2.5 py-1 rounded-lg border border-beige text-xs bg-white">
            <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
            <option value="Lunas" ${o.status === 'Lunas' ? 'selected' : ''}>Lunas</option>
            <option value="Dikirim" ${o.status === 'Dikirim' ? 'selected' : ''}>Dikirim</option>
          </select>
        </td>
      </tr>
    `).join('');
  }

  const productsTable = document.getElementById('adminProductsTable');
  if (productsTable) {
    productsTable.innerHTML = products.map(p => `
      <tr>
        <td class="p-4 font-semibold">${p.name}</td>
        <td class="p-4 text-xs">${p.category} (${p.sub_category})</td>
        <td class="p-4 font-bold">${formatRupiah(p.price)}</td>
        <td class="p-4">${p.stock} pcs</td>
        <td class="p-4 space-x-2 text-xs">
          <button onclick="editProduct(${p.id})" class="text-blue-600 font-semibold">Edit</button>
          <button onclick="deleteProduct(${p.id})" class="text-rose-600 font-semibold">Hapus</button>
        </td>
      </tr>
    `).join('');
  }

  const expensesTable = document.getElementById('adminExpensesTable');
  if (expensesTable) {
    expensesTable.innerHTML = expenses.map(ex => `
      <tr>
        <td class="p-4 text-xs">${ex.expense_date.slice(0, 10)}</td>
        <td class="p-4 font-semibold">${ex.title}<br><span class="text-xs font-normal text-mocha">${ex.notes || ''}</span></td>
        <td class="p-4 text-xs">${ex.category}</td>
        <td class="p-4 font-bold text-rose-600">${formatRupiah(ex.amount)}</td>
      </tr>
    `).join('');
  }
}

async function updateOrderStatus(id, status) {
  await fetch(`${API_URL}/orders/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
  });
  await fetchAllData();
}

function editProduct(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  document.getElementById('productFormTitle').innerText = 'Edit Produk: ' + p.name;
  document.getElementById('prodId').value = p.id;
  document.getElementById('prodName').value = p.name;
  document.getElementById('prodCategory').value = p.category;
  document.getElementById('prodSubCategory').value = p.sub_category;
  document.getElementById('prodColor').value = p.color;
  document.getElementById('prodPrice').value = p.price;
  document.getElementById('prodStock').value = p.stock;
  document.getElementById('prodImage').value = p.image_url;
  document.getElementById('prodBadge').value = p.badge || '';
  document.getElementById('prodDesc').value = p.description || '';
}

function resetProductForm() {
  document.getElementById('productFormTitle').innerText = 'Tambah Produk Baru';
  document.getElementById('adminProductForm').reset();
  document.getElementById('prodId').value = '';
}

async function saveProduct(e) {
  e.preventDefault();
  const id = document.getElementById('prodId').value;
  const payload = {
    name: document.getElementById('prodName').value,
    category: document.getElementById('prodCategory').value,
    sub_category: document.getElementById('prodSubCategory').value,
    color: document.getElementById('prodColor').value,
    price: document.getElementById('prodPrice').value,
    stock: document.getElementById('prodStock').value,
    image_url: document.getElementById('prodImage').value,
    badge: document.getElementById('prodBadge').value,
    description: document.getElementById('prodDesc').value
  };

  const url = id ? `${API_URL}/products/${id}` : `${API_URL}/products`;
  const method = id ? 'PUT' : 'POST';

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  resetProductForm();
  await fetchAllData();
}

async function deleteProduct(id) {
  if (!confirm('Hapus produk ini?')) return;
  await fetch(`${API_URL}/products/${id}`, { method: 'DELETE' });
  await fetchAllData();
}

async function saveExpense(e) {
  e.preventDefault();
  const payload = {
    title: document.getElementById('expTitle').value,
    category: document.getElementById('expCategory').value,
    amount: document.getElementById('expAmount').value,
    expense_date: document.getElementById('expDate').value,
    notes: document.getElementById('expNotes').value
  };

  await fetch(`${API_URL}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  e.target.reset();
  await fetchAllData();
}