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
    product: "Steam 50元充值卡",
    amount: 50.0,
    email: "test@example.com",
    status: "已完成",
    cardKey: "STEAM-ABCD-EFGH-1234",
    createdAt: "2024-02-09 10:30:00",
  },
};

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
                <div class="product-buttons">
                    <button class="btn btn-cart" onclick="addToCart(${p.id})">加入购物车</button>
                    <button class="btn btn-buy" onclick="openBuyModal(${p.id})">立即购买</button>
                </div>
            </div>
        </div>
    `,
    )
    .join("");
}

// 打开购买弹窗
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

// 提交订单
function submitOrder() {
  const email = document.getElementById("buyerEmail").value.trim();
  const qty = parseInt(document.getElementById("buyQuantity").value) || 1;

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("请输入有效邮箱地址", "error");
    return;
  }

  // 生成订单和卡密
  const orderId = "ORD" + Date.now();
  const cardKeys = [];
  for (let i = 0; i < qty; i++) {
    cardKeys.push(
      `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
    );
  }

  // 存储订单
  ordersDB[orderId] = {
    id: orderId,
    product: currentProduct.name,
    amount: currentProduct.price * qty,
    email: email,
    status: "已完成",
    cardKey: cardKeys.join("\n"),
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  // 显示结果
  document.getElementById("buyForm").style.display = "none";
  document.getElementById("payResult").innerHTML = `
        <div class="result-success">
            <div class="result-icon">✅</div>
            <div class="result-title">支付成功</div>
            <div class="result-desc">订单号: ${orderId}</div>
            <div style="text-align:left;margin-bottom:16px;">
                <div class="form-label">您的卡密:</div>
                <div class="card-key-box">${cardKeys.join("<br>")}</div>
            </div>
            <button class="btn btn-copy" onclick="copyKey('${cardKeys.join("\\n")}')">复制卡密</button>
        </div>
    `;
  document.getElementById("payResult").style.display = "block";

  showToast("支付成功，卡密已生成", "success");
}

// 复制卡密
function copyKey(text) {
  navigator.clipboard
    .writeText(text)
    .then(() => {
      showToast("卡密已复制", "success");
    })
    .catch(() => {
      showToast("复制失败，请手动复制", "error");
    })
    .finally(() => {
      // Fallback for some environments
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
    document.getElementById("orderResult").innerHTML = `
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
                    <div class="card-key-box">${order.cardKey.replace(/\n/g, "<br>")}</div>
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
}

// Toast提示
function showToast(msg, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type === "success" ? "✅" : "❌"}</span><span>${msg}</span>`;
  document.getElementById("toastContainer").appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

// 购物车数据
let cart = [];

// 添加到购物车
function addToCart(productId) {
  const product = products.find((p) => p.id === productId);
  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    if (existingItem.quantity < 10) {
      existingItem.quantity++;
      showToast(`${product.name} 数量已更新`, "success");
    } else {
      showToast("该商品最多购买10件", "error");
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
    showToast(`${product.name} 已加入购物车`, "success");
  }

  updateCartBadge();
}

// 更新购物车数量徽章
function updateCartBadge() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cartBadge").textContent = totalItems;
}

// 显示购物车
function showCart() {
  renderCartItems();
  document.getElementById("cartModal").classList.add("active");
}

// 渲染购物车商品
function renderCartItems() {
  const cartItemsEl = document.getElementById("cartItems");
  const cartFooter = document.getElementById("cartFooter");

  if (cart.length === 0) {
    cartItemsEl.innerHTML = `
            <div class="cart-empty">
                <div style="font-size: 4rem; margin-bottom: 16px;">🛒</div>
                <div>购物车是空的</div>
            </div>
        `;
    cartFooter.style.display = "none";
    return;
  }

  cartFooter.style.display = "flex";
  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
            <div class="cart-item-icon">${item.icon}</div>
            <div class="cart-item-info">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
            </div>
            <div class="cart-item-qty">
                <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                <span>${item.quantity}</span>
                <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
            </div>
            <div class="cart-item-subtotal">¥${(item.price * item.quantity).toFixed(2)}</div>
            <button class="cart-item-remove" onclick="removeFromCart(${item.id})">🗑️</button>
        </div>
    `,
    )
    .join("");

  updateCartTotal();
}

// 更新商品数量
function updateQuantity(productId, change) {
  const item = cart.find((item) => item.id === productId);
  if (!item) return;

  const newQty = item.quantity + change;
  if (newQty < 1) {
    removeFromCart(productId);
    return;
  }
  if (newQty > 10) {
    showToast("该商品最多购买10件", "error");
    return;
  }

  item.quantity = newQty;
  updateCartBadge();
  renderCartItems();
}

// 从购物车删除商品
function removeFromCart(productId) {
  const item = cart.find((item) => item.id === productId);
  cart = cart.filter((item) => item.id !== productId);
  updateCartBadge();
  renderCartItems();
  showToast(`${item.name} 已从购物车移除`, "success");
}

// 计算购物车总价
function updateCartTotal() {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("cartTotal").textContent = total.toFixed(2);
}

// 结算购物车
function checkoutCart() {
  if (cart.length === 0) {
    showToast("购物车是空的", "error");
    return;
  }

  closeModal("cartModal");
  renderCheckoutItems();
  document.getElementById("checkoutForm").style.display = "block";
  document.getElementById("checkoutResult").style.display = "none";
  document.getElementById("checkoutEmail").value = "";
  document.getElementById("checkoutModal").classList.add("active");
}

// 渲染结算商品列表
function renderCheckoutItems() {
  const checkoutItems = document.getElementById("checkoutItems");
  checkoutItems.innerHTML = `
        <div class="checkout-items-list">
            ${cart
              .map(
                (item) => `
                <div class="checkout-item">
                    <span>${item.icon} ${item.name}</span>
                    <span>¥${item.price.toFixed(2)} × ${item.quantity}</span>
                </div>
            `,
              )
              .join("")}
        </div>
    `;

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  document.getElementById("checkoutTotalPrice").textContent = total.toFixed(2);
}

// 提交购物车订单
function submitCartOrder() {
  const email = document.getElementById("checkoutEmail").value.trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("请输入有效邮箱地址", "error");
    return;
  }

  const orderId = "ORD" + Date.now();
  const allCardKeys = {};
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  cart.forEach((item) => {
    const cardKeys = [];
    for (let i = 0; i < item.quantity; i++) {
      cardKeys.push(
        `KEY-${Math.random().toString(36).substr(2, 8).toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      );
    }
    allCardKeys[item.name] = cardKeys;
  });

  const productNames = cart
    .map((item) => `${item.name}×${item.quantity}`)
    .join("; ");
  const flatCardKeys = Object.values(allCardKeys).flat().join("\n");

  ordersDB[orderId] = {
    id: orderId,
    product: productNames,
    amount: totalAmount,
    email: email,
    status: "已完成",
    cardKey: flatCardKeys,
    createdAt: new Date().toLocaleString("zh-CN"),
  };

  document.getElementById("checkoutForm").style.display = "none";

  const cardKeysHtml = Object.entries(allCardKeys)
    .map(
      ([name, keys]) => `
        <div style="margin-bottom: 16px; text-align: left;">
            <div class="form-label">${name}:</div>
            <div class="card-key-box">${keys.join("<br>")}</div>
        </div>
    `,
    )
    .join("");

  document.getElementById("checkoutResult").innerHTML = `
        <div class="result-success">
            <div class="result-icon">✅</div>
            <div class="result-title">支付成功</div>
            <div class="result-desc">订单号: ${orderId}</div>
            ${cardKeysHtml}
            <button class="btn btn-copy" onclick="copyKey('${flatCardKeys.replace(/\n/g, "\\n")}')">复制所有卡密</button>
        </div>
    `;
  document.getElementById("checkoutResult").style.display = "block";

  cart = [];
  updateCartBadge();

  showToast("支付成功，所有卡密已生成", "success");
}

// 初始化
renderProducts();
