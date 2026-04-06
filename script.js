// CheeseComputer - Hệ thống quản lý toàn diện
// JavaScript logic cho giao diện người dùng

// Dữ liệu mẫu (giả lập database)
let currentUser = null; // Bắt đầu với null để hiển thị public interface
let isRegisterMode = false;
let users = [
    // Admin accounts
    { id: "ADM-001", name: "Admin System", email: "admin@cheesecomputer.com", password: "admin123", role: "admin", status: "active" },
    // Manager account
    { id: "MGR-001", name: "Nguyễn Quang", email: "manager@cheesecomputer.com", password: "manager123", role: "manager", status: "active" },
    // Warehouse staff accounts
    { id: "WH-001", name: "Nguyễn Văn Kho", email: "kho@cheesecomputer.com", password: "kho123", role: "warehouse", status: "active" },
    { id: "WH-002", name: "Trần Thị Nhập", email: "nhap@cheesecomputer.com", password: "nhap123", role: "warehouse", status: "active" },
    // Business customer accounts
    { id: "B2B-001", name: "Công ty ABC", email: "contact@abc.com", password: "b2b123", role: "business", status: "active" },
    { id: "B2B-002", name: "Công ty XYZ", email: "info@xyz.com", password: "b2b456", role: "business", status: "active" },
    // Personal customer accounts
    { id: "CUS-001", name: "Lê Minh Tuấn", email: "tuan@gmail.com", password: "cus123", role: "personal", status: "active" },
    { id: "CUS-002", name: "Phạm Thị Lan", email: "lan@gmail.com", password: "cus456", role: "personal", status: "active" }
];
let products = [
    { id: "LT-001", name: "Laptop Asus ROG Strix", price: 28500000, code: "LT-001" },
    { id: "MS-001", name: "Chuột Logitech G Pro", price: 3200000, code: "MS-001" },
    { id: "KB-001", name: "Bàn phím Mechanical", price: 4500000, code: "KB-001" }
];
let staff = [
    { id: "NV-101", name: "Trần Đại Quang", email: "quang@cheese.com", role: "Quản lý" },
    { id: "NV-102", name: "Nguyễn Thị Lan", email: "lan@cheese.com", role: "Kho" }
];
let cart = [];
let chatHistory = [
    { type: "system", message: "Hệ thống: Chào bạn! CheeseComputer có thể giúp gì cho bạn?" },
    { type: "user", message: "Tôi cần tư vấn cấu hình học CNTT." }
];

// Khởi tạo ứng dụng
document.addEventListener('DOMContentLoaded', function() {
    initApp();
});

function initApp() {
    // Thiết lập event listeners
    setupEventListeners();

    // Hiển thị public interface trước
    showPublicInterface();

    // Hiển thị thông báo chào mừng
    showToast("Chào mừng đến với CheeseComputer!", "success");
}

// Thiết lập tất cả event listeners
function setupEventListeners() {
    // Event delegation cho toàn bộ document
    document.addEventListener('click', handleClick);
    document.addEventListener('submit', handleSubmit);
    
    // Event cho chat
    const chatInput = document.getElementById('chat-input');
    const chatSend = document.getElementById('chat-send');
    if (chatInput && chatSend) {
        chatSend.addEventListener('click', sendChatMessage);
        chatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') sendChatMessage();
        });
    }
    
    // Event cho tìm kiếm sản phẩm cá nhân
    const searchBtn = document.getElementById('search-product-btn');
    const searchInput = document.getElementById('search-product-input');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', searchProducts);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchProducts();
        });
    }

    const authToggle = document.getElementById('auth-toggle');
    if (authToggle) {
        authToggle.addEventListener('click', function(e) {
            e.preventDefault();
            toggleAuthMode();
        });
    }

    // Event cho tìm kiếm sản phẩm công khai
    const publicSearchBtn = document.getElementById('public-search-product-btn');
    const publicSearchInput = document.getElementById('public-search-product-input');
    if (publicSearchBtn && publicSearchInput) {
        publicSearchBtn.addEventListener('click', searchProducts);
        publicSearchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') searchProducts();
        });
    }
}

// Xử lý tất cả click events
function handleClick(e) {
    const target = e.target.closest('[data-view], [data-action], [data-modal]');
    if (!target) return;
    
    e.preventDefault();
    
    // Xử lý chuyển view
    if (target.hasAttribute('data-view')) {
        switchView(target.getAttribute('data-view'));
    }
    
    // Xử lý actions
    if (target.hasAttribute('data-action')) {
        handleAction(target.getAttribute('data-action'), target);
    }
    
    // Xử lý modal
    if (target.hasAttribute('data-modal')) {
        showModal(target.getAttribute('data-modal'));
    }
}

// Xử lý form submissions
function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formId = form.id;
    
    switch(formId) {
        case 'profile-form':
            updateProfile(form);
            break;
        case 'password-form':
            changePassword(form);
            break;
        case 'checkout-form':
            processCheckout(form);
            break;
        case 'preorder-form':
            processPreorder(form);
            break;
        case 'warranty-form':
            submitWarranty(form);
            break;
        case 'product-form':
            saveProduct(form);
            break;
        case 'staff-form':
            saveStaff(form);
            break;
        case 'import-report-form':
            createImportReport(form);
            break;
        case 'open-account-form':
            createOpenAccount(form);
            break;
        case 'auth-form':
            handleAuth(form);
            break;
    }
}

// Chuyển đổi giữa các view
function switchView(viewId) {
    // Kiểm tra quyền truy cập
    if (!checkViewAccess(viewId)) {
        showToast("Bạn không có quyền truy cập vào trang này!", "error");
        return;
    }

    // Ẩn tất cả views
    document.querySelectorAll('.page-view').forEach(view => {
        view.style.display = 'none';
    });

    // Ẩn tất cả sidebars
    document.querySelectorAll('.sidebar').forEach(sidebar => {
        sidebar.style.display = 'none';
    });

    const publicHeader = document.getElementById('public-header');
    const topbar = document.getElementById('main-topbar');
    const isPublicScreen = viewId.startsWith('view-public') || viewId === 'view-auth';

    if (isPublicScreen && !currentUser) {
        if (publicHeader) publicHeader.style.display = 'block';
        if (topbar) topbar.style.display = 'none';
    } else {
        if (publicHeader) publicHeader.style.display = 'none';
    }

    // Hiển thị sidebar phù hợp với role
    showRoleSidebar();

    // Hiển thị view được chọn
    const targetView = document.getElementById(viewId);
    if (targetView) {
        targetView.style.display = 'block';

        // Cập nhật dữ liệu cho view cụ thể
        switch(viewId) {
            case 'view-public-products':
            case 'view-store-front':
                renderProductGrid();
                break;
            case 'view-manage-products':
                renderProductTable();
                break;
            case 'view-manage-staff':
                renderStaffTable();
                break;
            case 'view-debt':
                renderDebtTable();
                break;
            case 'view-reports':
            case 'view-warehouse-reports':
                renderReports();
                break;
            case 'view-stock-report':
                renderStockReport();
                break;
            case 'view-access-control':
                renderAccessTable();
                break;
            case 'view-open-account':
                renderOpenAccountForm();
                break;
            case 'view-chat-support':
                renderChatHistory();
                break;
            case 'view-checkout':
                renderCart();
                break;
        }
    }
}

// Kiểm tra quyền truy cập view
function checkViewAccess(viewId) {
    // Public views không cần đăng nhập
    const publicViews = ['view-public-store', 'view-public-products', 'view-public-about', 'view-public-contact', 'view-auth'];
    if (publicViews.includes(viewId)) return true;

    // Các view khác cần đăng nhập
    if (!currentUser) return false;

    const rolePermissions = {
        'admin': ['view-profile', 'view-access-control', 'view-open-account'],
        'manager': ['view-profile', 'view-manage-products', 'view-manage-staff', 'view-reports', 'view-create-import-report', 'view-stock-report', 'view-open-account', 'view-product-form', 'view-staff-form'],
        'warehouse': ['view-profile', 'view-inventory', 'view-incoming-goods', 'view-outgoing-goods', 'view-stock-transfer', 'view-damaged-goods', 'view-warehouse-reports', 'view-movement-reports'],
        'business': ['view-business-profile', 'view-business-users', 'view-b2b-products', 'view-bulk-order', 'view-debt', 'view-b2b-support'],
        'personal': ['view-profile', 'view-store-front', 'view-order-history', 'view-checkout', 'view-pre-order', 'view-warranty', 'view-chat-support']
    };

    // Kiểm tra quyền theo role
    return rolePermissions[currentUser.role]?.includes(viewId) || false;
}

// Hiển thị sidebar phù hợp với role
function showRoleSidebar() {
    const mainContent = document.querySelector('.main-content');
    document.querySelectorAll('.sidebar').forEach(sidebar => {
        sidebar.classList.remove('visible');
        sidebar.style.display = 'none';
    });
    if (mainContent) {
        mainContent.classList.remove('with-sidebar');
    }

    if (!currentUser) return;

    const sidebarId = `sidebar-${currentUser.role}`;
    const sidebar = document.getElementById(sidebarId);
    if (sidebar) {
        sidebar.style.display = 'block';
        sidebar.classList.add('visible');
        if (mainContent) {
            mainContent.classList.add('with-sidebar');
        }
    }

    // Hiển thị topbar khi đăng nhập
    const topbar = document.getElementById('main-topbar');
    if (topbar) {
        topbar.style.display = 'flex';
    }

    // Ẩn public header khi đã vào hệ thống
    const publicHeader = document.getElementById('public-header');
    if (publicHeader) {
        publicHeader.style.display = 'none';
    }
}

// Hiển thị public interface
function showPublicInterface() {
    // Ẩn tất cả sidebars
    document.querySelectorAll('.sidebar').forEach(sidebar => {
        sidebar.classList.remove('visible');
        sidebar.style.display = 'none';
    });

    const mainContent = document.querySelector('.main-content');
    if (mainContent) {
        mainContent.classList.remove('with-sidebar');
    }

    // Ẩn topbar
    const topbar = document.getElementById('main-topbar');
    if (topbar) {
        topbar.style.display = 'none';
    }

    // Hiển thị public header
    const publicHeader = document.getElementById('public-header');
    if (publicHeader) {
        publicHeader.style.display = 'block';
    }

    // Hiển thị view xem sản phẩm mặc định
    switchView('view-public-products');
}

// Xử lý các actions
function handleAction(action, element) {
    switch(action) {
        case 'logout':
            logout();
            break;
        case 'go-cart':
            switchView('view-checkout');
            break;
        case 'show-login-modal':
            // Hiển thị trang đăng nhập công khai
            const publicHeader = document.getElementById('public-header');
            if (publicHeader) {
                publicHeader.style.display = 'block';
            }
            switchView('view-auth');
            break;
        case 'new-product':
            showProductForm();
            break;
        case 'new-staff':
            showStaffForm();
            break;
        case 'cancel-edit':
            switchView('view-manage-products');
            break;
        case 'confirm':
            confirmDelete();
            break;
        case 'cancel-account':
            cancelAccount();
            break;
        case 'confirm-ban':
            banAccount();
            break;
        case 'toast':
            showToast(element.getAttribute('data-msg'), 'info');
            break;
    }
}

// Hiển thị modal
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        
        // Thêm event listener để đóng modal
        modal.addEventListener('click', function(e) {
            if (e.target === modal || e.target.classList.contains('btn-close-modal')) {
                modal.style.display = 'none';
            }
        });
    }
}

// Cập nhật giao diện người dùng
function updateUI() {
    if (!currentUser) return;

    // Cập nhật thông tin user trên topbar
    const topbarUser = document.getElementById('topbar-user');
    const topbarStatus = document.getElementById('topbar-status');
    const topbarRole = document.getElementById('topbar-role');

    if (topbarUser) topbarUser.textContent = currentUser.name;
    if (topbarStatus) topbarStatus.textContent = "Đang hoạt động";
    if (topbarRole) {
        const roleNames = {
            'admin': 'Quản trị viên',
            'manager': 'Quản lý',
            'warehouse': 'Nhân viên kho',
            'business': 'Khách hàng doanh nghiệp',
            'personal': 'Khách hàng cá nhân'
        };
        topbarRole.textContent = roleNames[currentUser.role] || currentUser.role;
    }
}

// Form handlers
function updateProfile(form) {
    const name = form.querySelector('#profile-name').value;
    const email = form.querySelector('#profile-email').value;
    const phone = form.querySelector('#profile-phone').value;
    
    currentUser.name = name;
    currentUser.email = email;
    currentUser.phone = phone;
    
    updateUI();
    showToast("Cập nhật thông tin thành công!", "success");
    form.reset();
}

function changePassword(form) {
    const oldPass = form.querySelector('#password-old').value;
    const newPass = form.querySelector('#password-new').value;
    
    // Giả lập kiểm tra mật khẩu cũ
    if (oldPass !== "admin123") {
        showToast("Mật khẩu cũ không đúng!", "error");
        return;
    }
    
    if (newPass.length < 6) {
        showToast("Mật khẩu mới phải có ít nhất 6 ký tự!", "error");
        return;
    }
    
    showToast("Đổi mật khẩu thành công!", "success");
    form.reset();
}

function processCheckout(form) {
    const address = form.querySelector('#checkout-address').value;
    const payment = form.querySelector('#checkout-payment').value;
    
    if (!address.trim()) {
        showToast("Vui lòng nhập địa chỉ giao hàng!", "error");
        return;
    }
    
    showToast("Đặt hàng thành công! Mã đơn hàng: CC" + Date.now(), "success");
    cart = [];
    updateCartCount();
    form.reset();
    const nextView = currentUser && currentUser.role === 'personal' ? 'view-store-front' : 'view-public-store';
    switchView(nextView);
}

function processPreorder(form) {
    const name = form.querySelector('#preorder-name').value;
    const phone = form.querySelector('#preorder-phone').value;
    const deposit = parseInt(form.querySelector('#preorder-deposit').value);
    
    if (!name.trim() || !phone.trim()) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }
    
    showToast(`Đặt cọc thành công! Số tiền: ${deposit.toLocaleString()} đ`, "success");
    form.reset();
}

function submitWarranty(form) {
    const orderId = form.querySelector('#warranty-order').value;
    const sn = form.querySelector('#warranty-sn').value;
    const note = form.querySelector('#warranty-note').value;
    
    if (!orderId.trim() || !sn.trim() || !note.trim()) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }
    
    showToast("Gửi yêu cầu bảo hành thành công! Mã yêu cầu: BH" + Date.now(), "success");
    form.reset();
}

function saveProduct(form) {
    const name = form.querySelector('#product-name').value;
    const code = form.querySelector('#product-code').value;
    const price = parseInt(form.querySelector('#product-price').value);
    
    if (!name.trim() || !code.trim() || !price) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }
    
    const newProduct = {
        id: code,
        name: name,
        price: price,
        code: code
    };
    
    products.push(newProduct);
    showToast("Lưu sản phẩm thành công!", "success");
    form.reset();
    switchView('view-manage-products');
}

function saveStaff(form) {
    const name = form.querySelector('#staff-name').value;
    const email = form.querySelector('#staff-email').value;
    const role = form.querySelector('#staff-role').value;
    const password = form.querySelector('#staff-password').value;

    if (!name.trim() || !email.trim() || !password.trim()) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }

    // Kiểm tra email đã tồn tại chưa
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showToast("Email đã được sử dụng!", "error");
        return;
    }

    // Tạo ID mới
    const rolePrefix = role === 'Quản lý' ? 'ADM' : 'WH';
    const newId = `${rolePrefix}-${String(users.filter(u => u.role === (role === 'Quản lý' ? 'admin' : 'warehouse')).length + 1).padStart(3, '0')}`;

    // Thêm user mới vào database
    const newUser = {
        id: newId,
        name: name,
        email: email,
        password: password,
        role: role === 'Quản lý' ? 'admin' : 'warehouse',
        status: 'active'
    };
    users.push(newUser);

    // Thêm vào danh sách staff hiển thị
    const newStaff = {
        id: newId,
        name: name,
        email: email,
        role: role
    };
    staff.push(newStaff);

    showToast(`Đã tạo tài khoản nhân viên thành công! Email: ${email}, Mật khẩu: ${password}`, "success");
    form.reset();
    switchView('view-manage-staff');
}

function createImportReport(form) {
    const supplier = form.querySelector('#import-supplier').value;
    const date = form.querySelector('#import-date').value;
    
    if (!supplier.trim() || !date) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }
    
    showToast("Tạo báo cáo nhập kho thành công!", "success");
    form.reset();
}

function handleAuth(form) {
    const email = form.querySelector('#auth-email').value.trim();
    const password = form.querySelector('#auth-password').value;

    if (isRegisterMode) {
        const name = form.querySelector('#auth-name').value.trim();
        const passwordConfirm = form.querySelector('#auth-password-confirm').value;

        if (!name || !email || !password || !passwordConfirm) {
            showToast("Vui lòng điền đầy đủ thông tin đăng ký!", "error");
            return;
        }

        if (password !== passwordConfirm) {
            showToast("Mật khẩu và xác nhận mật khẩu không khớp!", "error");
            return;
        }

        if (users.some(u => u.email === email)) {
            showToast("Email này đã được đăng ký!", "error");
            return;
        }

        const newUser = {
            id: `CUS-${String(users.filter(u => u.role === 'personal').length + 1).padStart(3, '0')}`,
            name: name,
            email: email,
            password: password,
            role: 'personal',
            status: 'active'
        };
        users.push(newUser);
        currentUser = { ...newUser };

        updateUI();
        toggleAuthMode(false);
        showToast(`Đăng ký thành công! Chào mừng ${newUser.name}`, "success");
        switchView('view-store-front');
        form.reset();
        return;
    }

    // Tìm user trong database
    const user = users.find(u => u.email === email && u.password === password && u.status === 'active');

    if (user) {
        currentUser = {
            id: user.id,
            name: user.name,
            email: user.email,
            role: user.role
        };

        // Ẩn public header và hiển thị role-based interface
        const publicHeader = document.getElementById('public-header');
        if (publicHeader) {
            publicHeader.style.display = 'none';
        }

        updateUI();
        showToast(`Đăng nhập thành công! Chào mừng ${user.name}`, "success");

        // Chuyển đến view đầu tiên theo role
        switch(user.role) {
            case 'admin':
                switchView('view-access-control');
                break;
            case 'manager':
                switchView('view-manage-products');
                break;
            case 'warehouse':
                switchView('view-inventory');
                break;
            case 'business':
                switchView('view-business-profile');
                break;
            case 'personal':
                switchView('view-store-front');
                break;
            default:
                switchView('view-public-store');
        }
    } else {
        showToast("Tài khoản hoặc mật khẩu không đúng!", "error");
    }

    form.reset();
}

function toggleAuthMode(forceState) {
    if (typeof forceState === 'boolean') {
        isRegisterMode = forceState;
    } else {
        isRegisterMode = !isRegisterMode;
    }

    const registerFields = document.getElementById('auth-register-fields');
    const authTitle = document.getElementById('auth-title');
    const authSubmit = document.getElementById('auth-submit');
    const authToggleLabel = document.getElementById('auth-toggle-label');
    const authToggle = document.getElementById('auth-toggle');

    if (registerFields) registerFields.style.display = isRegisterMode ? 'block' : 'none';
    if (authTitle) authTitle.textContent = isRegisterMode ? 'Đăng ký tài khoản' : 'Đăng nhập';
    if (authSubmit) authSubmit.textContent = isRegisterMode ? 'Đăng ký' : 'Đăng nhập';
    if (authToggleLabel) authToggleLabel.textContent = isRegisterMode ? 'Bạn đã có tài khoản?' : 'Chưa có tài khoản?';
    if (authToggle) authToggle.textContent = isRegisterMode ? 'Đăng nhập' : 'Đăng ký';
}

// Render functions
function renderProductGrid() {
    const grid = document.getElementById('store-product-grid');
    if (grid) {
        grid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-img"><i class="fa-solid fa-laptop"></i></div>
                <h4>${product.name}</h4>
                <p class="price">${product.price.toLocaleString()} đ</p>
                <button class="btn-save full-width-btn" onclick="addToCart('${product.id}')">Thêm vào giỏ</button>
            </div>
        `).join('');
    }

    const publicGrid = document.getElementById('public-store-product-grid');
    if (publicGrid) {
        publicGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-img"><i class="fa-solid fa-laptop"></i></div>
                <h4>${product.name}</h4>
                <p class="price">${product.price.toLocaleString()} đ</p>
                <button class="btn-save full-width-btn" onclick="addToCart('${product.id}')">Thêm vào giỏ</button>
            </div>
        `).join('');
    }
}

function renderProductTable() {
    const tbody = document.getElementById('product-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = products.map(product => `
        <tr>
            <td>${product.code}</td>
            <td>${product.name}</td>
            <td>${product.price.toLocaleString()} đ</td>
            <td>
                <button class="btn-action edit" onclick="editProduct('${product.id}')"><i class="fa-solid fa-pen"></i></button>
                <button class="btn-action delete" onclick="showModal('modal-delete')"><i class="fa-solid fa-trash"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderStaffTable() {
    const tbody = document.getElementById('staff-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = staff.map(member => `
        <tr>
            <td>${member.id}</td>
            <td>${member.name}</td>
            <td><span class="badge">${member.role}</span></td>
            <td>
                <button class="btn-action edit" onclick="editStaff('${member.id}')"><i class="fa-solid fa-user-pen"></i></button>
                <button class="btn-action delete" onclick="showModal('modal-delete')"><i class="fa-solid fa-user-minus"></i></button>
            </td>
        </tr>
    `).join('');
}

function renderDebtTable() {
    const tbody = document.getElementById('debt-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = `
        <tr><td>B2B-001</td><td>Công ty Công nghệ X</td><td>45.000.000 đ</td><td>15/04/2026</td></tr>
        <tr><td>B2B-002</td><td>Công ty Phần mềm Y</td><td>28.000.000 đ</td><td>22/05/2026</td></tr>
    `;
}

function renderReports() {
    const salesEl = document.getElementById('report-sales');
    const debtEl = document.getElementById('report-debt');
    
    if (salesEl) salesEl.textContent = "450.500.000 đ";
    if (debtEl) debtEl.textContent = "120.000.000 đ";
}

function renderStockReport() {
    const totalEl = document.getElementById('stock-total');
    const valueEl = document.getElementById('stock-value');
    const lowEl = document.getElementById('stock-low');

    if (totalEl) totalEl.textContent = "257";
    if (valueEl) valueEl.textContent = "850.000.000 đ";
    if (lowEl) lowEl.textContent = "12 sản phẩm";
}

function renderAccessTable() {
    const tbody = document.getElementById('access-table-body');
    if (!tbody) return;
    
    tbody.innerHTML = `
        <tr>
            <td>khachhang01@gmail.com</td>
            <td>Khách hàng</td>
            <td><span class="badge success">Hoạt động</span></td>
            <td>
                <button class="btn-action edit" onclick="showToast('Đã nâng cấp TK doanh nghiệp!', 'success')"><i class="fa-solid fa-briefcase"></i></button>
                <button class="btn-action" style="color:#f59e0b;" onclick="showToast('Đã khóa tài khoản!', 'warning')"><i class="fa-solid fa-lock"></i></button>
                <button class="btn-action delete" onclick="showModal('modal-ban-account')"><i class="fa-solid fa-ban"></i></button>
            </td>
        </tr>
    `;
    renderAccessControlButtons();
}

function renderAccessControlButtons() {
    const adminBtns = document.querySelectorAll('#access-control-actions .admin-only');
    const managerBtns = document.querySelectorAll('#access-control-actions .manager-only');
    const accessActions = document.getElementById('access-control-actions');

    if (!accessActions) return;

    const isManager = currentUser && currentUser.role === 'manager';
    const isAdmin = currentUser && currentUser.role === 'admin';

    if (isManager) {
        adminBtns.forEach(btn => btn.style.display = 'none');
        managerBtns.forEach(btn => btn.style.display = 'inline-flex');
        accessActions.style.display = 'flex';
    } else if (isAdmin) {
        adminBtns.forEach(btn => btn.style.display = 'inline-flex');
        managerBtns.forEach(btn => btn.style.display = 'none');
        accessActions.style.display = 'flex';
    } else {
        accessActions.style.display = 'none';
    }
}

function renderChatHistory() {
    const history = document.getElementById('chat-history');
    if (!history) return;
    
    history.innerHTML = chatHistory.map(msg => `
        <div class="chat-msg ${msg.type}"><p>${msg.message}</p></div>
    `).join('');
}

function renderCart() {
    const cartItems = document.getElementById('checkout-cart-items');
    const totalEl = document.getElementById('checkout-total');
    
    if (!cartItems || !totalEl) return;
    
    let total = 0;
    cartItems.innerHTML = cart.map(item => {
        total += item.price;
        return `
            <div class="cart-item">
                <div class="item-img"><i class="fa-solid fa-laptop"></i></div>
                <div class="item-info"><h4>${item.name}</h4><p>Số lượng: 1</p></div>
                <div class="item-price"><strong>${item.price.toLocaleString()} đ</strong></div>
            </div>
        `;
    }).join('') || '<p>Giỏ hàng trống</p>';
    
    totalEl.textContent = total.toLocaleString() + ' đ';
    updateCartCount();
}

// Utility functions
function addToCart(productId) {
    if (!currentUser) {
        const confirmLogin = confirm('Bạn cần đăng nhập để thêm sản phẩm vào giỏ hàng. Chuyển sang trang đăng nhập?');
        if (confirmLogin) {
            switchView('view-auth');
        }
        return;
    }

    const product = products.find(p => p.id === productId);
    if (product) {
        cart.push(product);
        updateCartCount();
        showToast(`Đã thêm ${product.name} vào giỏ hàng!`, "success");
    }
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

function searchProducts() {
    const personalInput = document.getElementById('search-product-input');
    const publicInput = document.getElementById('public-search-product-input');
    let query = '';

    if (publicInput && publicInput.offsetParent !== null) {
        query = publicInput.value.toLowerCase();
    } else if (personalInput) {
        query = personalInput.value.toLowerCase();
    }

    const filtered = products.filter(p => p.name.toLowerCase().includes(query));

    const renderToGrid = (gridId) => {
        const grid = document.getElementById(gridId);
        if (!grid) return;
        grid.innerHTML = filtered.map(product => `
            <div class="product-card">
                <div class="product-img"><i class="fa-solid fa-laptop"></i></div>
                <h4>${product.name}</h4>
                <p class="price">${product.price.toLocaleString()} đ</p>
                <button class="btn-save full-width-btn" onclick="addToCart('${product.id}')">Thêm vào giỏ</button>
            </div>
        `).join('') || '<p>Không tìm thấy sản phẩm nào</p>';
    };

    renderToGrid('store-product-grid');
    renderToGrid('public-store-product-grid');
}


function sendChatMessage() {
    const input = document.getElementById('chat-input');
    if (!input || !input.value.trim()) return;
    
    const message = input.value.trim();
    chatHistory.push({ type: "user", message: message });
    
    // Giả lập phản hồi từ hệ thống
    setTimeout(() => {
        chatHistory.push({ 
            type: "system", 
            message: "Hệ thống: Cảm ơn bạn đã liên hệ. Tư vấn viên sẽ phản hồi trong vòng 5 phút." 
        });
        renderChatHistory();
    }, 1000);
    
    input.value = '';
    renderChatHistory();
}

function showProductForm() {
    document.getElementById('product-form-title').textContent = 'Thêm sản phẩm mới';
    switchView('view-product-form');
}

function showStaffForm() {
    document.getElementById('staff-form-title').textContent = 'Thêm nhân viên mới';
    switchView('view-staff-form');
}

function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    
    document.getElementById('product-form-title').textContent = 'Cập nhật sản phẩm';
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-code').value = product.code;
    document.getElementById('product-price').value = product.price;
    
    switchView('view-product-form');
}

function editStaff(id) {
    const member = staff.find(s => s.id === id);
    if (!member) return;
    
    document.getElementById('staff-form-title').textContent = 'Cập nhật nhân viên';
    document.getElementById('staff-name').value = member.name;
    document.getElementById('staff-email').value = member.email;
    document.getElementById('staff-role').value = member.role;
    
    switchView('view-staff-form');
}

function confirmDelete() {
    showToast("Đã xóa thành công!", "success");
    document.getElementById('modal-delete').style.display = 'none';
}

function cancelAccount() {
    showToast("Tài khoản đã được hủy!", "warning");
    document.getElementById('modal-cancel-account').style.display = 'none';
}

function banAccount() {
    showToast("Đã cấm tài khoản!", "error");
    document.getElementById('modal-ban-account').style.display = 'none';
}

function renderOpenAccountForm() {
    const roleGroup = document.getElementById('open-account-role-group');
    const roleSelect = document.getElementById('open-account-role');
    const title = document.querySelector('#view-open-account .page-title');

    if (currentUser && currentUser.role === 'manager') {
        if (roleGroup) roleGroup.style.display = 'none';
        if (roleSelect) roleSelect.value = 'business';
        if (title) title.textContent = 'Mở tài khoản doanh nghiệp';
    } else if (currentUser && currentUser.role === 'admin') {
        if (roleGroup) roleGroup.style.display = 'block';
        if (title) title.textContent = 'Mở tài khoản';
        if (roleSelect) roleSelect.innerHTML = `
            <option value="business">Khách hàng doanh nghiệp</option>
            <option value="personal">Khách hàng cá nhân</option>
            <option value="warehouse">Nhân viên kho</option>
            <option value="manager">Quản lý</option>
        `;
    } else {
        if (roleGroup) roleGroup.style.display = 'block';
        if (title) title.textContent = 'Mở tài khoản mới';
    }
}

function createOpenAccount(form) {
    const name = form.querySelector('#open-account-name').value.trim();
    const email = form.querySelector('#open-account-email').value.trim();
    const password = form.querySelector('#open-account-password').value;
    const roleSelect = document.getElementById('open-account-role');
    const role = currentUser && currentUser.role === 'manager' ? 'business' : (roleSelect ? roleSelect.value : 'personal');

    if (!name || !email || !password) {
        showToast("Vui lòng nhập đầy đủ thông tin!", "error");
        return;
    }

    if (users.some(u => u.email === email)) {
        showToast("Email đã tồn tại!", "error");
        return;
    }

    const newUser = {
        id: `${role.toUpperCase().slice(0,3)}-${String(users.filter(u => u.role === role).length + 1).padStart(3, '0')}`,
        name: name,
        email: email,
        password: password,
        role: role,
        status: 'active'
    };

    users.push(newUser);
    showToast(`Tạo tài khoản thành công cho ${role === 'business' ? 'doanh nghiệp' : role === 'personal' ? 'khách hàng cá nhân' : role === 'warehouse' ? 'nhân viên kho' : 'quản lý'}!`, 'success');
    form.reset();
    switchView('view-access-control');
}

function logout() {
    currentUser = null;

    // Ẩn tất cả sidebars
    document.querySelectorAll('.sidebar').forEach(sidebar => {
        sidebar.style.display = 'none';
    });

    // Ẩn topbar
    const topbar = document.getElementById('main-topbar');
    if (topbar) {
        topbar.style.display = 'none';
    }

    // Hiển thị public interface
    showPublicInterface();

    showToast("Đã đăng xuất!", "info");
}

// Toast notification system
function showToast(message, type = 'info') {
    // Tạo toast element
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fa-solid ${getToastIcon(type)}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;
    
    // Thêm vào DOM
    document.body.appendChild(toast);
    
    // Tự động ẩn sau 3 giây
    setTimeout(() => {
        if (toast.parentElement) {
            toast.remove();
        }
    }, 3000);
}

function getToastIcon(type) {
    switch(type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}