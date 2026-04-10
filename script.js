// 模拟商品数据
const products = [
  {
    id: 1,
    name: "Steam 50元充值卡",
    desc: "Steam平台通用充值卡",
    price: 50.0,
    stock: 156,
    icon: "🎮",
  },
  {
    id: 2,
    name: "网易云音乐VIP年卡",
    desc: "黑胶VIP会员365天",
    price: 88.0,
    stock: 89,
    icon: "🎵",
  },
  {
    id: 3,
    name: "Office 365 家庭版",
    desc: "正版Office一年授权",
    price: 298.0,
    stock: 45,
    icon: "💼",
  },
  {
    id: 4,
    name: "腾讯视频VIP季卡",
    desc: "腾讯视频会员90天",
    price: 45.0,
    stock: 234,
    icon: "📺",
  },
  {
    id: 5,
    name: "Windows 11 Pro",
    desc: "正版激活密钥永久",
    price: 298.0,
    stock: 89,
    icon: "💻",
  },
  {
    id: 6,
    name: "B站大会员年卡",
    desc: "哔哩哔哩大会员365天",
    price: 98.0,
    stock: 345,
    icon: "📱",
  },
];

// 模拟订单存储
const ordersDB = {
  ORD20240209001: {
    id: "ORD20240209001",
    items: [{ product: "Steam 50元充值卡", quantity: 1, price: 50.0 }],
    amount: 50.0,
    email: "test@example.com",
    status: "已完成",
    cardKeys: ["STEAM-ABCD-EFGH-1234"],
    createdAt: "2024-02-09 10:30:00",
  },
};

// 购物车数据
let cart = [];
let currentProduct = null;

// 渲染商品列表
function renderProducts() {
  const grid = document.getElementById("productsGrid");
  grid.innerHTML = products
    .map(
      (p) => `
        <div class="product-card">
            <div class="product-image">${p.icon}</div>
            <div class="product-info">
                <div class="product-name">${p.name}</div>
                <div class="product-desc">${p.desc}</div>
                <div class="product-meta">
                    <span class="product-price">¥${p.price.toFixed(2)}</span>
                    <span class="product-stock">库存: ${p.stock}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-cart" onclick="addToCart(${p.id})">加入购物车</button>
                    <button class="btn btn-buy" onclick="openBuyModal(${p.id})">立即购买</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// 添加到购物车
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    if (existingItem.quantity < product.stock) {
      existingItem.quantity++;
      showToast(
        `已将 ${product.name} 数量增加到 ${existingItem.quantity}`,
        "success",
      );
    } else {
      showToast("该商品库存不足", "error");
      return;
    }
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      icon: product.icon,
      quantity: 1,
    });
    showToast(`已将 ${product.name} 加入购物车`, "success");
  }

  updateCartBadge();
}

// 更新购物车徽章
function updateCartBadge() {
  const badge = document.getElementById("cartBadge");
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems;
  badge.style.display = totalItems > 0 ? "flex" : "none";
}

// 打开购物车弹窗
function openCartModal() {
  renderCartItems();
  document.getElementById("cartModal").classList.add("active");
}

// 渲染购物车商品
function renderCartItems() {
  const cartItemsContainer = document.getElementById("cartItems");
  const cartTotalElement = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <div class="cart-empty-text">购物车是空的</div>
                <div class="cart-empty-desc">快去挑选心仪的商品吧</div>
            </div>
        `;
    cartTotalElement.textContent = "0.00";
    return;
  }

  cartItemsContainer.innerHTML = cart
    .map(
      (item, index) => `
        <div class="cart-item">
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="quantity-control">
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, -1)">-</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="quantity-btn" onclick="updateCartItemQuantity(${index}, 1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeCartItem(${index})">删除</button>
            </div>
        </div>
    `,
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotalElement.textContent = total.toFixed(2);
}

// 更新购物车商品数量
function updateCartItemQuantity(index, change) {
  const item = cart[index];
  const product = products.find((p) => p.id === item.id);
  const newQuantity = item.quantity + change;

  if (newQuantity <= 0) {
    removeCartItem(index);
    return;
  }

  if (newQuantity > product.stock) {
    showToast("库存不足", "error");
    return;
  }

  item.quantity = newQuantity;
  renderCartItems();
  updateCartBadge();
}

// 删除购物车商品
function removeCartItem(index) {
  const itemName = cart[index].name;
  cart.splice(index, 1);
  renderCartItems();
  updateCartBadge();
  showToast(`已将 ${itemName} 从购物车移除`, "success");
}

// 从购物车结算
function checkoutFromCart() {
  if (cart.length === 0) {
    showToast("购物车是空的", "error");
    return;
  }
  closeModal("cartModal");
  openCheckoutModal();
}

// 打开结算弹窗
function openCheckoutModal() {
  const checkoutItems = document.getElementById("checkoutItems");
  const checkoutTotal = document.getElementById("checkoutTotal");

  checkoutItems.innerHTML = cart
    .map(
      (item) => `
        <div class="checkout-item">
            <span>${item.name} x${item.quantity}</span>
            <span>¥${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `,
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  checkoutTotal.textContent = total.toFixed(2);

  document.getElementById("buyerEmail").value = "";
  document.getElementById("payMethod").value = "alipay";
  document.getElementById("checkoutModal").classList.add("active");
}

// 提交购物车订单
function submitCartOrder() {
  const email = document.getElementById("buyerEmail").value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("请输入有效邮箱地址", "error");
    return;
  }

  // 生成订单和卡密
  const orderId = "ORD" + Date.now();
  const cardKeys = [];
  const orderItems = [];

  cart.forEach((item) => {
    for (let i = 0; i < item.quantity; i++) {
      cardKeys.push({
        product: item.name,
        key: `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      });
    }
    orderItems.push({
      product: item.name,
      quantity: item.quantity,
      price: item.price,
    });
  });

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // 存储订单
  ordersDB[orderId] = {
    id: orderId,
    items: orderItems,
    amount: totalAmount,
    email: email,
    status: "已完成",
    cardKeys: cardKeys,
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  // 显示结果
  const cardKeysHtml = cardKeys
    .map(
      (ck) => `
        <div class="card-key-item">
            <div class="card-key-product">${ck.product}</div>
            <div class="card-key-code">${ck.key}</div>
        </div>
    `,
    )
    .join("");

  document.getElementById("checkoutForm").style.display = "none";
  document.getElementById("checkoutResult").innerHTML = `
        <div class="result-success">
            <div class="result-icon">✅</div>
            <div class="result-title">支付成功</div>
            <div class="result-desc">订单号: ${orderId}</div>
            <div style="text-align:left;margin-bottom:16px;">
                <div class="form-label">您的卡密:</div>
                <div class="card-key-box">${cardKeysHtml}</div>
            </div>
            <button class="btn btn-copy" onclick="copyAllKeys('${cardKeys.map((k) => k.product + ": " + k.key).join("\\n")}')">复制全部卡密</button>
        </div>
    `;
  document.getElementById("checkoutResult").style.display = "block";

  // 清空购物车
  cart = [];
  updateCartBadge();

  showToast("支付成功，卡密已生成", "success");
}

// 打开购买弹窗（单商品直接购买）
function openBuyModal(id) {
  currentProduct = products.find((p) => p.id === id);
  document.getElementById("modalProductInfo").innerHTML = `
        <div style="background:var(--gray-50);padding:16px;border-radius:8px;margin-bottom:20px;">
            <div style="font-weight:600;font-size:1.125rem;margin-bottom:4px;">${currentProduct.name}</div>
            <div style="color:var(--gray-500);font-size:0.875rem;">${currentProduct.desc}</div>
        </div>
    `;
  document.getElementById("buyQuantity").value = 1;
  updateTotalPrice();
  document.getElementById("buyForm").style.display = "block";
  document.getElementById("payResult").style.display = "none";
  document.getElementById("buyModal").classList.add("active");
}

// 更新价格
function updateTotalPrice() {
  const qty = parseInt(document.getElementById("buyQuantity").value) || 1;
  document.getElementById("totalPrice").textContent = (
    currentProduct.price * qty
  ).toFixed(2);
}
document
  .getElementById("buyQuantity")
  .addEventListener("input", updateTotalPrice);

// 提交单商品订单
function submitOrder() {
  const email = document.getElementById("buyerEmailSingle").value.trim();
  const qty = parseInt(document.getElementById("buyQuantity").value) || 1;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("请输入有效邮箱地址", "error");
    return;
  }

  // 生成订单和卡密
  const orderId = "ORD" + Date.now();
  const cardKeys = [];
  for (let i = 0; i < qty; i++) {
    cardKeys.push({
      product: currentProduct.name,
      key: `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
    });
  }

  // 存储订单
  ordersDB[orderId] = {
    id: orderId,
    items: [
      {
        product: currentProduct.name,
        quantity: qty,
        price: currentProduct.price,
      },
    ],
    amount: currentProduct.price * qty,
    email: email,
    status: "已完成",
    cardKeys: cardKeys,
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  // 显示结果
  const cardKeysHtml = cardKeys
    .map(
      (ck) => `
        <div class="card-key-item">
            <div class="card-key-product">${ck.product}</div>
            <div class="card-key-code">${ck.key}</div>
        </div>
    `,
    )
    .join("");

  document.getElementById("buyForm").style.display = "none";
  document.getElementById("payResult").innerHTML = `
        <div class="result-success">
            <div class="result-icon">✅</div>
            <div class="result-title">支付成功</div>
            <div class="result-desc">订单号: ${orderId}</div>
            <div style="text-align:left;margin-bottom:16px;">
                <div class="form-label">您的卡密:</div>
                <div class="card-key-box">${cardKeysHtml}</div>
            </div>
            <button class="btn btn-copy" onclick="copyAllKeys('${cardKeys.map((k) => k.product + ": " + k.key).join("\\n")}')">复制全部卡密</button>
        </div>
    `;
  document.getElementById("payResult").style.display = "block";

  showToast("支付成功，卡密已生成", "success");
}

// 复制全部卡密
function copyAllKeys(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast("卡密已复制", "success");
    })
    .catch(() => {
      showToast("复制失败，请手动复制", "error");
    });
}

// 订单查询
function showOrderQuery() {
  document.getElementById("queryOrderId").value = "";
  document.getElementById("orderResult").innerHTML = "";
  document.getElementById("orderModal").classList.add("active");
}

function queryOrder() {
  const orderId = document.getElementById("queryOrderId").value.trim();
  if (!orderId) {
    showToast("请输入订单号", "error");
    return;
  }

  const order = ordersDB[orderId];
  if (order) {
    const itemsHtml = order.items
      .map(
        (item) => `
            <div class="order-item-row">
                <span>${item.product} x${item.quantity}</span>
                <span>¥${(item.price * item.quantity).toFixed(2)}</span>
            </div>
        `,
      )
      .join("");

    const cardKeysHtml = order.cardKeys
      .map(
        (ck) => `
            <div class="card-key-item">
                <div class="card-key-product">${ck.product || order.items[0].product}</div>
                <div class="card-key-code">${ck.key || ck}</div>
            </div>
        `,
      )
      .join("");

    document.getElementById("orderResult").innerHTML = `
            <div class="order-result">
                <div class="order-info">
                    <div class="order-row"><span>订单号</span><span>${order.id}</span></div>
                    <div class="order-row order-items-row">
                        <span>商品</span>
                        <div class="order-items-list">${itemsHtml}</div>
                    </div>
                    <div class="order-row"><span>金额</span><span>¥${order.amount.toFixed(2)}</span></div>
                    <div class="order-row"><span>状态</span><span style="color:var(--success)">${order.status}</span></div>
                    <div class="order-row"><span>时间</span><span>${order.createdAt}</span></div>
                </div>
                <div style="margin-top:16px;">
                    <div class="form-label">卡密:</div>
                    <div class="card-key-box">${cardKeysHtml}</div>
                </div>
            </div>
        `;
  } else {
    document.getElementById("orderResult").innerHTML = `
            <div style="text-align:center;padding:24px;color:var(--gray-500);">未找到该订单</div>
        `;
  }
}

// 关闭弹窗
function closeModal(id) {
  document.getElementById(id).classList.remove("active");

  // 重置结算弹窗
  if (id === "checkoutModal") {
    document.getElementById("checkoutForm").style.display = "block";
    document.getElementById("checkoutResult").style.display = "none";
  }

  // 重置单商品购买弹窗
  if (id === "buyModal") {
    document.getElementById("buyForm").style.display = "block";
    document.getElementById("payResult").style.display = "none";
  }
}

// Toast提示
function showToast(msg, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === "success" ? "✅" : "❌"}</span><span>${msg}</span>`;
  document.getElementById("toastContainer").appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// 初始化
renderProducts();
updateCartBadge();
