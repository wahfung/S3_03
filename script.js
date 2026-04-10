// 模拟商品数据
const products = [
    { id: 1, name: "Steam 50元充值卡", desc: "Steam平台通用充值卡", price: 50.00, stock: 156, icon: "🎮" },
    { id: 2, name: "网易云音乐VIP年卡", desc: "黑胶VIP会员365天", price: 88.00, stock: 89, icon: "🎵" },
    { id: 3, name: "Office 365 家庭版", desc: "正版Office一年授权", price: 298.00, stock: 45, icon: "💼" },
    { id: 4, name: "腾讯视频VIP季卡", desc: "腾讯视频会员90天", price: 45.00, stock: 234, icon: "📺" },
    { id: 5, name: "Windows 11 Pro", desc: "正版激活密钥永久", price: 298.00, stock: 89, icon: "💻" },
    { id: 6, name: "B站大会员年卡", desc: "哔哩哔哩大会员365天", price: 98.00, stock: 345, icon: "📱" }
];

// 模拟订单存储
const ordersDB = {
    "ORD20240209001": {
        id: "ORD20240209001",
        product: "Steam 50元充值卡",
        amount: 50.00,
        email: "test@example.com",
        status: "已完成",
        cardKey: "STEAM-ABCD-EFGH-1234",
        createdAt: "2024-02-09 10:30:00"
    }
};

let currentProduct = null;

// 渲染商品列表
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = products.map(p => `
        <div class="product-card" onclick="openBuyModal(${p.id})">
            <div class="product-image">${p.icon}</div>
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-desc">${p.desc}</div>
                <div class="product-meta">
                    <span class="product-price">¥${p.price.toFixed(2)}</span>
                    <span class="product-stock">库存: ${p.stock}</span>
                </div>
                <button class="btn">立即购买</button>
            </div>
        </div>
    `).join('');
}

// 打开购买弹窗
function openBuyModal(id) {
    currentProduct = products.find(p => p.id === id);
    document.getElementById('modalProductInfo').innerHTML = `
        <div style="background:var(--gray-50);padding:16px;border-radius:8px;margin-bottom:20px;">
            <div style="font-weight:600;font-size:1.125rem;margin-bottom:4px;">${currentProduct.name}</div>
            <div style="color:var(--gray-500);font-size:0.875rem;">${currentProduct.desc}</div>
        </div>
    `;
    document.getElementById('buyQuantity').value = 1;
    updateTotalPrice();
    document.getElementById('buyForm').style.display = 'block';
    document.getElementById('payResult').style.display = 'none';
    document.getElementById('buyModal').classList.add('active');
}

// 更新价格
function updateTotalPrice() {
    const qty = parseInt(document.getElementById('buyQuantity').value) || 1;
    document.getElementById('totalPrice').textContent = (currentProduct.price * qty).toFixed(2);
}
document.getElementById('buyQuantity').addEventListener('input', updateTotalPrice);

// 提交订单
function submitOrder() {
    const email = document.getElementById('buyerEmail').value.trim();
    const qty = parseInt(document.getElementById('buyQuantity').value) || 1;

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showToast('请输入有效邮箱地址', 'error');
        return;
    }

    // 生成订单和卡密
    const orderId = 'ORD' + Date.now();
    const cardKeys = [];
    for (let i = 0; i < qty; i++) {
        cardKeys.push(`KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`);
    }

    // 存储订单
    ordersDB[orderId] = {
        id: orderId,
        product: currentProduct.name,
        amount: currentProduct.price * qty,
        email: email,
        status: "已完成",
        cardKey: cardKeys.join('\n'),
        createdAt: new Date().toLocaleString('zh-CN')
    };

    // 显示结果
    document.getElementById('buyForm').style.display = 'none';
    document.getElementById('payResult').innerHTML = `
        <div class="result-success">
            <div class="result-icon">✅</div>
            <div class="result-title">支付成功</div>
            <div class="result-desc">订单号: ${orderId}</div>
            <div style="text-align:left;margin-bottom:16px;">
                <div class="form-label">您的卡密:</div>
                <div class="card-key-box">${cardKeys.join('<br>')}</div>
            </div>
            <button class="btn btn-copy" onclick="copyKey('${cardKeys.join('\\n')}')">复制卡密</button>
        </div>
    `;
    document.getElementById('payResult').style.display = 'block';

    showToast('支付成功，卡密已生成', 'success');
}

// 复制卡密
function copyKey(text) {
    navigator.clipboard.writeText(text).then(() => {
        showToast('卡密已复制', 'success');
    }).catch(() => {
        showToast('复制失败，请手动复制', 'error');
    }).finally(() => {
        // Fallback for some environments
    });
}

// 订单查询
function showOrderQuery() {
    document.getElementById('queryOrderId').value = '';
    document.getElementById('orderResult').innerHTML = '';
    document.getElementById('orderModal').classList.add('active');
}

function queryOrder() {
    const orderId = document.getElementById('queryOrderId').value.trim();
    if (!orderId) {
        showToast('请输入订单号', 'error');
        return;
    }

    const order = ordersDB[orderId];
    if (order) {
        document.getElementById('orderResult').innerHTML = `
            <div class="order-result">
                <div class="order-info">
                    <div class="order-row"><span>订单号</span><span>${order.id}</span></div>
                    <div class="order-row"><span>商品</span><span>${order.product}</span></div>
                    <div class="order-row"><span>金额</span><span>¥${order.amount.toFixed(2)}</span></div>
                    <div class="order-row"><span>状态</span><span style="color:var(--success)">${order.status}</span></div>
                    <div class="order-row"><span>时间</span><span>${order.createdAt}</span></div>
                </div>
                <div style="margin-top:16px;">
                    <div class="form-label">卡密:</div>
                    <div class="card-key-box">${order.cardKey.replace(/\n/g, '<br>')}</div>
                </div>
            </div>
        `;
    } else {
        document.getElementById('orderResult').innerHTML = `
            <div style="text-align:center;padding:24px;color:var(--gray-500);">未找到该订单</div>
        `;
    }
}

// 关闭弹窗
function closeModal(id) {
    document.getElementById(id).classList.remove('active');
}

// Toast提示
function showToast(msg, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `<span>${type === 'success' ? '✅' : '❌'}</span><span>${msg}</span>`;
    document.getElementById('toastContainer').appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// 初始化
renderProducts();
