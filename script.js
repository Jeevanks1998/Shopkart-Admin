// ===== ShopKart Admin Panel - Enhanced Functionality =====

// Check authentication
(function() {
  const adminSession = JSON.parse(
    localStorage.getItem('shopkart_admin') || 
    sessionStorage.getItem('shopkart_admin') || 
    'null'
  );
  
  if (!adminSession || !adminSession.loggedIn) {
    window.location.href = 'admin-login.html';
    return;
  }
  
  // Set admin info
  const nameEl = document.getElementById('adminName');
  const avatarEl = document.getElementById('adminAvatar');
  const roleEl = document.getElementById('adminRole');
  const welcomeEl = document.getElementById('dashboardWelcome');
  
  if (nameEl) nameEl.textContent = adminSession.username || 'Admin';
  if (avatarEl) avatarEl.textContent = (adminSession.username || 'A').charAt(0).toUpperCase();
  if (roleEl) roleEl.textContent = adminSession.role === 'super_admin' ? 'Super Admin' : 
                                    adminSession.role === 'admin' ? 'Admin' : 
                                    adminSession.role === 'editor' ? 'Editor' : 'Viewer';
  if (welcomeEl) welcomeEl.textContent = adminSession.username || 'Admin';
  
  // Add login notification
  addNotification('login', 'Session Started', `Welcome back, ${adminSession.username}!`, 'info');
})();

// ===== DATA STORE =====
const AdminData = {
  products: [],
  orders: [],
  customers: [],
  
  init() {
    if (typeof PRODUCTS !== 'undefined' && Array.isArray(PRODUCTS)) {
      this.products = JSON.parse(JSON.stringify(PRODUCTS));
    } else {
      const stored = localStorage.getItem('admin_products');
      this.products = stored ? JSON.parse(stored) : this.getDefaultProducts();
    }
    
    const storedOrders = localStorage.getItem('admin_orders');
    this.orders = storedOrders ? JSON.parse(storedOrders) : this.getDefaultOrders();
    
    const storedCustomers = localStorage.getItem('admin_customers');
    this.customers = storedCustomers ? JSON.parse(storedCustomers) : this.getDefaultCustomers();
    
    // Initialize admin accounts if not exists
    const adminAccounts = JSON.parse(localStorage.getItem('admin_accounts') || '[]');
    if (adminAccounts.length === 0) {
      adminAccounts.push({
        username: 'admin',
        email: 'admin@shopkart.com',
        password: 'admin123',
        role: 'super_admin',
        lastLogin: new Date().toISOString(),
        status: 'active'
      });
      localStorage.setItem('admin_accounts', JSON.stringify(adminAccounts));
    }
    
    // Initialize notifications if not exists
    if (!localStorage.getItem('admin_notifications')) {
      this.addDefaultNotifications();
    }
    
    this.saveAll();
  },
  
  saveAll() {
    localStorage.setItem('admin_products', JSON.stringify(this.products));
    localStorage.setItem('admin_orders', JSON.stringify(this.orders));
    localStorage.setItem('admin_customers', JSON.stringify(this.customers));
  },
  
  addDefaultNotifications() {
    const notifications = [
      {
        id: Date.now() - 400000,
        type: 'order',
        title: 'New Order Received',
        message: 'Order #SK239487 has been placed by Shravya A',
        timestamp: new Date(Date.now() - 400000).toISOString(),
        read: false
      },
      {
        id: Date.now() - 300000,
        type: 'stock',
        title: 'Low Stock Alert',
        message: 'Samsung 65" QLED TV is running low (12 units left)',
        timestamp: new Date(Date.now() - 300000).toISOString(),
        read: false
      },
      {
        id: Date.now() - 200000,
        type: 'review',
        title: 'New Review',
        message: 'A 5-star review was posted for MacBook Air M2',
        timestamp: new Date(Date.now() - 200000).toISOString(),
        read: true
      },
      {
        id: Date.now() - 100000,
        type: 'system',
        title: 'System Update',
        message: 'Dashboard analytics have been updated',
        timestamp: new Date(Date.now() - 100000).toISOString(),
        read: true
      }
    ];
    localStorage.setItem('admin_notifications', JSON.stringify(notifications));
  },
  
  getDefaultProducts() {
    return [
      { id: 1, title: "Sony WH-1000XM5 Headphones", category: "Electronics", brand: "Sony", price: 24999, originalPrice: 34990, discount: 28, stock: 45, rating: 4.7, sales: 1250, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop" },
      { id: 2, title: "iPhone 15 Pro 256GB", category: "Mobiles", brand: "Apple", price: 119900, originalPrice: 134900, discount: 11, stock: 20, rating: 4.8, sales: 890 },
      { id: 3, title: "Samsung 65\" 4K QLED TV", category: "Electronics", brand: "Samsung", price: 74999, originalPrice: 109900, discount: 31, stock: 12, rating: 4.5, sales: 560 },
      { id: 4, title: "Nike Air Max 270", category: "Fashion", brand: "Nike", price: 8995, originalPrice: 12995, discount: 30, stock: 80, rating: 4.4, sales: 2100 },
      { id: 5, title: "MacBook Air M2", category: "Computers", brand: "Apple", price: 94900, originalPrice: 114900, discount: 17, stock: 25, rating: 4.9, sales: 720 }
    ];
  },
  
  getDefaultOrders() {
    return [
      { id: 'SK239487', customer: 'Shravya A', email: 'shravya@email.com', items: 2, total: 27498, date: '2026-05-04', status: 'Delivered', payment: 'UPI' },
      { id: 'SK239412', customer: 'Rahul M.', email: 'rahul@email.com', items: 1, total: 1299, date: '2026-05-03', status: 'Processing', payment: 'COD' },
      { id: 'SK239389', customer: 'Priya S.', email: 'priya@email.com', items: 3, total: 8497, date: '2026-05-02', status: 'Shipped', payment: 'Card' },
      { id: 'SK239355', customer: 'Arun K.', email: 'arun@email.com', items: 1, total: 119900, date: '2026-05-01', status: 'Delivered', payment: 'NetBanking' }
    ];
  },
  
  getDefaultCustomers() {
    return [
      { id: 1, name: 'Shravya A', email: 'shravya@email.com', phone: '+91 9876543210', orders: 5, totalSpent: 52495, joined: '2026-01-15' },
      { id: 2, name: 'Rahul M.', email: 'rahul@email.com', phone: '+91 9876543211', orders: 3, totalSpent: 15498, joined: '2026-02-20' }
    ];
  }
};

// ===== NOTIFICATION SYSTEM =====
function addNotification(type, title, message, category = 'info') {
  const notifications = JSON.parse(localStorage.getItem('admin_notifications') || '[]');
  notifications.unshift({
    id: Date.now(),
    type: type,
    title: title,
    message: message,
    category: category,
    timestamp: new Date().toISOString(),
    read: false
  });
  
  // Keep last 100 notifications
  if (notifications.length > 100) notifications.length = 100;
  
  localStorage.setItem('admin_notifications', JSON.stringify(notifications));
  updateNotificationBadge();
}

function getNotifications() {
  return JSON.parse(localStorage.getItem('admin_notifications') || '[]');
}

function updateNotificationBadge() {
  const notifications = getNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;
  
  const badge = document.getElementById('notificationBadge');
  const topBadge = document.getElementById('topNotificationBadge');
  
  if (badge) {
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'inline' : 'none';
  }
  if (topBadge) {
    topBadge.textContent = unreadCount;
    topBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
  }
}

function markAllNotificationsRead() {
  const notifications = getNotifications();
  notifications.forEach(n => n.read = true);
  localStorage.setItem('admin_notifications', JSON.stringify(notifications));
  updateNotificationBadge();
  renderNotifications();
}

function markNotificationRead(id) {
  const notifications = getNotifications();
  const notification = notifications.find(n => n.id === id);
  if (notification) {
    notification.read = true;
    localStorage.setItem('admin_notifications', JSON.stringify(notifications));
    updateNotificationBadge();
    renderNotifications();
  }
}

function deleteNotification(id) {
  let notifications = getNotifications();
  notifications = notifications.filter(n => n.id !== id);
  localStorage.setItem('admin_notifications', JSON.stringify(notifications));
  updateNotificationBadge();
  renderNotifications();
}

function clearAllNotifications() {
  if (confirm('Clear all notifications?')) {
    localStorage.setItem('admin_notifications', '[]');
    updateNotificationBadge();
    renderNotifications();
  }
}

function renderNotifications() {
  const notifications = getNotifications();
  const container = document.getElementById('notificationsList');
  
  if (!container) return;
  
  if (notifications.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px; color: var(--admin-text2);">
        <div style="font-size: 3rem; margin-bottom: 12px;">🔔</div>
        <h4>No notifications</h4>
        <p>You're all caught up!</p>
      </div>
    `;
    return;
  }
  
  container.innerHTML = notifications.map(notification => {
    const timeAgo = getTimeAgo(new Date(notification.timestamp));
    const iconMap = {
      login: '🔑',
      order: '📦',
      stock: '📉',
      review: '⭐',
      system: '⚙️',
      info: 'ℹ️',
      warning: '⚠️',
      success: '✅'
    };
    
    return `
      <div class="notification-item ${notification.read ? 'read' : 'unread'}" onclick="markNotificationRead(${notification.id})">
        <div class="notification-icon">${iconMap[notification.type] || '📌'}</div>
        <div class="notification-content">
          <div class="notification-header">
            <h4>${notification.title}</h4>
            <span class="notification-time">${timeAgo}</span>
          </div>
          <p>${notification.message}</p>
        </div>
        <button class="notification-delete" onclick="event.stopPropagation(); deleteNotification(${notification.id})" title="Delete">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
          </svg>
        </button>
      </div>
    `;
  }).join('');
  
  if (notifications.length > 0) {
    container.innerHTML += `
      <div style="text-align: center; padding: 16px;">
        <button class="btn-action" onclick="clearAllNotifications()">Clear All Notifications</button>
      </div>
    `;
  }
}

function getTimeAgo(date) {
  const seconds = Math.floor((new Date() - date) / 1000);
  if (seconds < 60) return 'Just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  return date.toLocaleDateString();
}

// ===== LOGOUT SYSTEM =====
function handleLogout() {
  document.getElementById('logoutModal').classList.add('show');
}

function closeLogoutModal() {
  document.getElementById('logoutModal').classList.remove('show');
}

function confirmLogout() {
  // Add logout notification
  const adminSession = JSON.parse(
    localStorage.getItem('shopkart_admin') || 
    sessionStorage.getItem('shopkart_admin') || 
    '{}'
  );
  
  addNotification('login', 'Admin Logout', `${adminSession.username || 'Admin'} logged out from the panel`, 'info');
  
  // Update last login for the account
  const adminAccounts = JSON.parse(localStorage.getItem('admin_accounts') || '[]');
  const account = adminAccounts.find(acc => acc.username === adminSession.username);
  if (account) {
    account.lastLogin = new Date().toISOString();
    localStorage.setItem('admin_accounts', JSON.stringify(adminAccounts));
  }
  
  // Clear session
  localStorage.removeItem('shopkart_admin');
  sessionStorage.removeItem('shopkart_admin');
  
  // Redirect to login page
  window.location.href = 'admin-login.html';
}

// ===== ADMIN ACCOUNT MANAGEMENT =====
function getAdminAccounts() {
  return JSON.parse(localStorage.getItem('admin_accounts') || '[]');
}

function saveAdminAccounts(accounts) {
  localStorage.setItem('admin_accounts', JSON.stringify(accounts));
}

function renderAdminAccounts() {
  const accounts = getAdminAccounts();
  const tableBody = document.getElementById('adminAccountsTable');
  
  if (!tableBody) return;
  
  tableBody.innerHTML = accounts.map(account => `
    <tr>
      <td><strong>${account.username}</strong></td>
      <td>${account.email}</td>
      <td>
        <span class="status-badge" style="background: ${account.role === 'super_admin' ? 'rgba(255,77,0,0.15)' : account.role === 'admin' ? 'rgba(59,130,246,0.15)' : 'rgba(139,92,246,0.15)'}; color: ${account.role === 'super_admin' ? '#FF4D00' : account.role === 'admin' ? '#3B82F6' : '#8B5CF6'}">
          ${account.role.replace('_', ' ').toUpperCase()}
        </span>
      </td>
      <td>${new Date(account.lastLogin).toLocaleString()}</td>
      <td>
        <span class="status-badge ${account.status === 'active' ? 'status-delivered' : 'status-cancelled'}">
          ${account.status}
        </span>
      </td>
      <td>
        ${account.role !== 'super_admin' ? `
          <button class="btn-action" onclick="toggleAccountStatus('${account.username}')">
            ${account.status === 'active' ? 'Deactivate' : 'Activate'}
          </button>
          <button class="btn-action danger" onclick="deleteAdminAccount('${account.username}')">Remove</button>
        ` : '<span style="color: var(--admin-text3); font-size: 0.8rem;">Primary Admin</span>'}
      </td>
    </tr>
  `).join('');
}

function showAddAccountModal() {
  document.getElementById('addAccountModal').classList.add('show');
}

function closeAddAccountModal() {
  document.getElementById('addAccountModal').classList.remove('show');
  document.getElementById('newAccountUsername').value = '';
  document.getElementById('newAccountEmail').value = '';
  document.getElementById('newAccountPassword').value = '';
}

function addAdminAccount() {
  const username = document.getElementById('newAccountUsername').value.trim();
  const email = document.getElementById('newAccountEmail').value.trim();
  const password = document.getElementById('newAccountPassword').value.trim();
  const role = document.getElementById('newAccountRole').value;
  
  if (!username || !email || !password) {
    alert('Please fill in all fields');
    return;
  }
  
  const accounts = getAdminAccounts();
  
  if (accounts.find(acc => acc.username === username)) {
    alert('Username already exists');
    return;
  }
  
  accounts.push({
    username,
    email,
    password,
    role,
    lastLogin: new Date().toISOString(),
    status: 'active'
  });
  
  saveAdminAccounts(accounts);
  addNotification('system', 'Account Created', `Admin account "${username}" has been created`, 'success');
  closeAddAccountModal();
  renderAdminAccounts();
}

function toggleAccountStatus(username) {
  const accounts = getAdminAccounts();
  const account = accounts.find(acc => acc.username === username);
  
  if (account) {
    account.status = account.status === 'active' ? 'inactive' : 'active';
    saveAdminAccounts(accounts);
    addNotification('system', 'Account Updated', `Account "${username}" status changed to ${account.status}`, 'info');
    renderAdminAccounts();
  }
}

function deleteAdminAccount(username) {
  if (confirm(`Are you sure you want to remove admin account "${username}"?`)) {
    let accounts = getAdminAccounts();
    accounts = accounts.filter(acc => acc.username !== username);
    saveAdminAccounts(accounts);
    addNotification('system', 'Account Removed', `Admin account "${username}" has been removed`, 'warning');
    renderAdminAccounts();
  }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
  AdminData.init();
  updateAllCounts();
  updateNotificationBadge();
  renderDashboard();
  initializeCharts();
});

// ===== NAVIGATION =====
function switchPage(pageName, element) {
  document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
  if (element) element.classList.add('active');
  
  document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
  const targetPage = document.getElementById(`page-${pageName}`);
  if (targetPage) targetPage.classList.add('active');
  
  switch(pageName) {
    case 'dashboard': renderDashboard(); initializeCharts(); break;
    case 'analytics': renderAnalytics(); break;
    case 'products': renderProducts(); break;
    case 'orders': renderOrders(); break;
    case 'customers': renderCustomers(); break;
    case 'notifications': renderNotifications(); break;
    case 'settings': renderAdminAccounts(); break;
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById('adminSidebar');
  const main = document.getElementById('adminMain');
  
  if (sidebar.style.width === '80px') {
    sidebar.style.width = 'var(--sidebar-width)';
    main.style.marginLeft = 'var(--sidebar-width)';
  } else {
    sidebar.style.width = '80px';
    main.style.marginLeft = '80px';
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const products = AdminData.products;
  const orders = AdminData.orders;
  const customers = AdminData.customers;
  
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.total, 0);
  
  document.getElementById('totalRevenue').textContent = `₹${totalRevenue.toLocaleString('en-IN')}`;
  document.getElementById('totalOrders').textContent = orders.length;
  document.getElementById('totalCustomers').textContent = customers.length;
  document.getElementById('totalProducts').textContent = products.length;
  
  const recentOrders = orders.slice(-5).reverse();
  document.getElementById('recentOrdersTable').innerHTML = recentOrders.map(order => `
    <tr>
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.date}</td>
      <td>₹${order.total.toLocaleString('en-IN')}</td>
      <td><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
      <td><button class="btn-action" onclick="viewOrder('${order.id}')">View</button></td>
    </tr>
  `).join('');
}

let revenueChartInstance = null;
let orderChartInstance = null;

function initializeCharts() {
  // Destroy existing charts
  if (revenueChartInstance) revenueChartInstance.destroy();
  if (orderChartInstance) orderChartInstance.destroy();
  
  const revenueCtx = document.getElementById('revenueChart');
  if (revenueCtx) {
    revenueChartInstance = new Chart(revenueCtx, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Revenue',
          data: [12500, 18900, 15600, 22300, 19800, 28400, 31000],
          borderColor: '#FF4D00',
          backgroundColor: 'rgba(255, 77, 0, 0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#FF4D00',
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { ticks: { color: '#9999aa', callback: v => '₹' + (v/1000) + 'K' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          x: { ticks: { color: '#9999aa' }, grid: { display: false } }
        }
      }
    });
  }
  
  const orderCtx = document.getElementById('orderChart');
  if (orderCtx) {
    orderChartInstance = new Chart(orderCtx, {
      type: 'bar',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [{
          label: 'Orders',
          data: [15, 22, 18, 28, 24, 35, 42],
          backgroundColor: '#00C851',
          borderRadius: 8
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { ticks: { color: '#9999aa' }, grid: { color: 'rgba(255,255,255,0.05)' } },
          x: { ticks: { color: '#9999aa' }, grid: { display: false } }
        }
      }
    });
  }
}

// ===== ANALYTICS =====
function renderAnalytics() {
  setTimeout(() => {
    const salesCtx = document.getElementById('salesTrendChart');
    if (salesCtx) {
      new Chart(salesCtx, {
        type: 'line',
        data: {
          labels: ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'],
          datasets: [{
            label: 'Sales',
            data: [28000, 32000, 29500, 38000, 35000, 42000, 48500],
            borderColor: '#3B82F6',
            backgroundColor: 'rgba(59, 130, 246, 0.1)',
            tension: 0.3,
            borderWidth: 2
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { ticks: { color: '#9999aa', callback: v => '₹' + (v/1000) + 'K' } },
            x: { ticks: { color: '#9999aa' } }
          }
        }
      });
    }
    
    const catCtx = document.getElementById('categoryChart');
    if (catCtx) {
      const categories = {};
      AdminData.products.forEach(p => {
        categories[p.category] = (categories[p.category] || 0) + 1;
      });
      
      new Chart(catCtx, {
        type: 'doughnut',
        data: {
          labels: Object.keys(categories),
          datasets: [{
            data: Object.values(categories),
            backgroundColor: ['#FF4D00', '#3B82F6', '#00C851', '#FFB800', '#8B5CF6']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: '#9999aa', padding: 15 } } }
        }
      });
    }
    
    const payCtx = document.getElementById('paymentChart');
    if (payCtx) {
      const payments = {};
      AdminData.orders.forEach(o => {
        payments[o.payment] = (payments[o.payment] || 0) + 1;
      });
      
      new Chart(payCtx, {
        type: 'pie',
        data: {
          labels: Object.keys(payments),
          datasets: [{
            data: Object.values(payments),
            backgroundColor: ['#FF4D00', '#3B82F6', '#00C851', '#FFB800']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom', labels: { color: '#9999aa', padding: 15 } } }
        }
      });
    }
    
    const topProducts = AdminData.products.sort((a, b) => (b.sales || 0) - (a.sales || 0)).slice(0, 5);
    document.getElementById('topProducts').innerHTML = topProducts.map((p, i) => `
      <div class="top-product-item">
        <span class="top-product-rank">${i + 1}</span>
        <span class="top-product-name">${p.title.substring(0, 30)}...</span>
        <span class="top-product-sales">${(p.sales || 0).toLocaleString()} sold</span>
      </div>
    `).join('');
  }, 300);
}

// ===== PRODUCTS =====
function renderProducts() {
  document.getElementById('productCount').textContent = AdminData.products.length;
  document.getElementById('productsTable').innerHTML = AdminData.products.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td>${p.title}</td>
      <td>${p.category}</td>
      <td>₹${p.price.toLocaleString('en-IN')}</td>
      <td>${p.stock}</td>
      <td>⭐ ${p.rating}</td>
      <td>
        <button class="btn-action" onclick="editProduct(${p.id})">Edit</button>
        <button class="btn-action danger" onclick="deleteProduct(${p.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function addProduct() {
  document.getElementById('modalTitle').textContent = 'Add Product';
  document.getElementById('productModal').classList.add('show');
  ['productName', 'productBrand', 'productPrice', 'productOriginalPrice', 
   'productStock', 'productDiscount', 'productDescription', 'productImage'].forEach(id => {
    document.getElementById(id).value = '';
  });
  window.editingProductId = null;
}

function editProduct(id) {
  const product = AdminData.products.find(p => p.id === id);
  if (!product) return;
  
  document.getElementById('modalTitle').textContent = 'Edit Product';
  document.getElementById('productModal').classList.add('show');
  
  document.getElementById('productName').value = product.title;
  document.getElementById('productCategory').value = product.category;
  document.getElementById('productBrand').value = product.brand;
  document.getElementById('productPrice').value = product.price;
  document.getElementById('productOriginalPrice').value = product.originalPrice;
  document.getElementById('productStock').value = product.stock;
  document.getElementById('productDiscount').value = product.discount;
  document.getElementById('productDescription').value = product.description || '';
  document.getElementById('productImage').value = product.image || '';
  
  window.editingProductId = id;
}

function saveProduct() {
  const name = document.getElementById('productName').value.trim();
  const category = document.getElementById('productCategory').value;
  const brand = document.getElementById('productBrand').value.trim();
  const price = parseFloat(document.getElementById('productPrice').value);
  const originalPrice = parseFloat(document.getElementById('productOriginalPrice').value);
  const stock = parseInt(document.getElementById('productStock').value);
  const discount = parseInt(document.getElementById('productDiscount').value);
  const description = document.getElementById('productDescription').value.trim();
  const image = document.getElementById('productImage').value.trim();
  
  if (!name || !price || !stock) {
    alert('Please fill in all required fields');
    return;
  }
  
  if (window.editingProductId) {
    const product = AdminData.products.find(p => p.id === window.editingProductId);
    if (product) {
      Object.assign(product, { title: name, category, brand, price, originalPrice, stock, discount, description, image });
      addNotification('system', 'Product Updated', `"${name}" has been updated`, 'info');
    }
  } else {
    const newId = Math.max(...AdminData.products.map(p => p.id), 0) + 1;
    AdminData.products.push({
      id: newId, title: name, category, brand, price, originalPrice, stock, 
      discount, description, image, rating: 0, sales: 0
    });
    addNotification('system', 'Product Added', `"${name}" has been added to inventory`, 'success');
  }
  
  AdminData.saveAll();
  closeModal();
  renderProducts();
  updateAllCounts();
}

function deleteProduct(id) {
  const product = AdminData.products.find(p => p.id === id);
  if (product && confirm(`Delete "${product.title}"?`)) {
    AdminData.products = AdminData.products.filter(p => p.id !== id);
    AdminData.saveAll();
    addNotification('system', 'Product Deleted', `"${product.title}" has been removed`, 'warning');
    renderProducts();
    updateAllCounts();
  }
}

function closeModal() {
  document.getElementById('productModal').classList.remove('show');
  window.editingProductId = null;
}

// ===== ORDERS =====
function renderOrders(filterStatus = 'all') {
  document.getElementById('orderCount').textContent = AdminData.orders.length;
  
  const filteredOrders = filterStatus === 'all' 
    ? AdminData.orders 
    : AdminData.orders.filter(o => o.status === filterStatus);
  
  document.getElementById('ordersTable').innerHTML = filteredOrders.map(order => `
    <tr>
      <td>#${order.id}</td>
      <td>${order.customer}</td>
      <td>${order.email}</td>
      <td>${order.items}</td>
      <td>₹${order.total.toLocaleString('en-IN')}</td>
      <td>${order.date}</td>
      <td><span class="status-badge status-${order.status.toLowerCase()}">${order.status}</span></td>
      <td><button class="btn-action" onclick="updateOrderStatus('${order.id}')">Update</button></td>
    </tr>
  `).join('');
}

function filterOrders() {
  const status = document.getElementById('orderStatusFilter').value;
  renderOrders(status);
}

function updateOrderStatus(orderId) {
  const order = AdminData.orders.find(o => o.id === orderId);
  if (!order) return;
  
  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];
  const currentIndex = statuses.indexOf(order.status);
  const nextStatus = statuses[(currentIndex + 1) % statuses.length];
  
  if (confirm(`Update order ${orderId} from "${order.status}" to "${nextStatus}"?`)) {
    order.status = nextStatus;
    AdminData.saveAll();
    addNotification('order', 'Order Updated', `Order ${orderId} status changed to ${nextStatus}`, 'info');
    renderOrders();
    updateAllCounts();
  }
}

function viewOrder(orderId) {
  addNotification('info', 'Order Details', `Viewing details for order ${orderId}`, 'info');
  alert(`Order ${orderId} details would open here in production.`);
}

// ===== CUSTOMERS =====
function renderCustomers() {
  document.getElementById('customersTable').innerHTML = AdminData.customers.map(c => `
    <tr>
      <td>#${c.id}</td>
      <td>${c.name}</td>
      <td>${c.email}</td>
      <td>${c.phone}</td>
      <td>${c.orders}</td>
      <td>₹${c.totalSpent.toLocaleString('en-IN')}</td>
      <td>${c.joined}</td>
    </tr>
  `).join('');
}

// ===== SETTINGS =====
function saveSettings() {
  const storeName = document.getElementById('storeName').value;
  const storeEmail = document.getElementById('storeEmail').value;
  const storePhone = document.getElementById('storePhone').value;
  
  localStorage.setItem('store_settings', JSON.stringify({ storeName, storeEmail, storePhone }));
  addNotification('system', 'Settings Saved', 'Store settings have been updated', 'success');
  alert('Settings saved successfully!');
}

function updateAdminAccount() {
  const password = document.getElementById('adminPassword').value;
  
  if (password) {
    const accounts = getAdminAccounts();
    const currentUser = JSON.parse(
      localStorage.getItem('shopkart_admin') || 
      sessionStorage.getItem('shopkart_admin') || 
      '{}'
    );
    
    const account = accounts.find(acc => acc.username === currentUser.username);
    if (account) {
      account.password = password;
      saveAdminAccounts(accounts);
      addNotification('system', 'Password Changed', 'Your password has been updated', 'success');
      alert('Password updated successfully!');
    }
  } else {
    alert('Please enter a new password');
  }
}

// ===== UTILITIES =====
function updateAllCounts() {
  document.getElementById('productCount').textContent = AdminData.products.length;
  document.getElementById('orderCount').textContent = AdminData.orders.length;
}

function showNotifications() {
  switchPage('notifications', document.querySelector('[data-page="notifications"]'));
}

function toggleDarkMode() {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('admin_dark_mode', document.body.classList.contains('light-mode') ? 'light' : 'dark');
}

function handleGlobalSearch() {
  const query = document.getElementById('globalSearch').value.toLowerCase();
  if (query.length > 2) {
    const productResults = AdminData.products.filter(p => 
      p.title.toLowerCase().includes(query)
    );
    
    if (productResults.length > 0) {
      switchPage('products', document.querySelector('[data-page="products"]'));
      document.getElementById('globalSearch').value = '';
    }
  }
}

// Load dark mode preference
(function() {
  const darkMode = localStorage.getItem('admin_dark_mode');
  if (darkMode === 'light') {
    document.body.classList.add('light-mode');
  }
})();

// Close modals on outside click
document.addEventListener('click', (e) => {
  if (e.target.id === 'productModal') closeModal();
  if (e.target.id === 'addAccountModal') closeAddAccountModal();
  if (e.target.id === 'logoutModal') closeLogoutModal();
});

// Periodic notification badge update
setInterval(updateNotificationBadge, 30000);