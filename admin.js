const config = window.HUAXIA_ORDER_CONFIG || {};
const state = { orders: [], filter: "all", password: sessionStorage.getItem("huaxia-admin-password") || "" };
const statusLabels = { new: "新订单", preparing: "制作中", completed: "已完成", cancelled: "已取消" };
const els = {
  loginPanel: document.querySelector("#login-panel"),
  loginForm: document.querySelector("#login-form"),
  password: document.querySelector("#admin-password"),
  loginError: document.querySelector("#login-error"),
  dashboard: document.querySelector("#dashboard"),
  list: document.querySelector("#orders-list"),
  empty: document.querySelector("#empty-orders"),
  message: document.querySelector("#dashboard-message"),
  refresh: document.querySelector("#refresh-orders"),
  updated: document.querySelector("#last-updated")
};

function refreshIcons() { if (window.lucide) window.lucide.createIcons(); }

function formatTime(value) {
  if (!value) return "时间未知";
  const date = value instanceof Date ? value : new Date(value.$date || value);
  if (Number.isNaN(date.getTime())) return "时间未知";
  return new Intl.DateTimeFormat("zh-CN", { month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}

function createText(tag, className, value) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  element.textContent = value;
  return element;
}

async function apiRequest(method, body) {
  if (!config.apiUrl) throw new Error("订单服务尚未配置");
  const response = await fetch(config.apiUrl, {
    method,
    headers: { "Content-Type": "application/json", "X-Admin-Password": state.password },
    body: body ? JSON.stringify(body) : undefined
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok || !result.ok) {
    const error = new Error(result.message || "请求失败，请稍后重试");
    error.status = response.status;
    throw error;
  }
  return result;
}

function updateSummary() {
  document.querySelector("#count-all").textContent = state.orders.length;
  ["new", "preparing", "completed"].forEach(status => {
    document.querySelector(`#count-${status}`).textContent = state.orders.filter(order => order.status === status).length;
  });
}

function detailBlock(label, value, wide = false) {
  const wrapper = document.createElement("div");
  if (wide) wrapper.className = "wide";
  wrapper.append(createText("span", "", label), createText("strong", "", value || "—"));
  return wrapper;
}

function createOrderCard(order) {
  const card = document.createElement("article");
  card.className = "order-card";

  const main = document.createElement("div");
  main.className = "order-main";
  const top = document.createElement("div");
  top.className = "order-top";
  const title = document.createElement("div");
  title.append(createText("h2", "order-number", order.orderNo || order._id || "订单"), createText("span", "order-time", formatTime(order.createdAt)));
  const badge = createText("span", `status-badge status-${order.status || "new"}`, statusLabels[order.status] || "新订单");
  top.append(title, badge);

  const customer = document.createElement("div");
  customer.className = "customer-grid";
  customer.append(
    detailBlock("顾客", order.name),
    detailBlock("联系电话", order.phone),
    detailBlock("用餐方式", order.service === "dine-in" ? "到店用餐" : "外送到家"),
    detailBlock("地址 / 取餐", order.address, true)
  );
  main.append(top, customer);
  if (order.note) main.append(createText("p", "order-note", `备注：${order.note}`));

  const side = document.createElement("div");
  side.className = "order-side";
  side.append(createText("span", "items-title", "菜品明细"));
  const items = document.createElement("ul");
  items.className = "order-items";
  (order.items || []).forEach(item => {
    const line = document.createElement("li");
    line.append(createText("span", "", item.name), createText("em", "", `×${item.qty}`), createText("b", "", `¥${item.lineTotal ?? item.price * item.qty}`));
    items.append(line);
  });
  side.append(items);

  const total = document.createElement("div");
  total.className = "order-total";
  total.append(createText("span", "", order.deliveryFee ? `含配送费 ¥${order.deliveryFee}` : "免配送费"), createText("strong", "", `¥${order.total || 0}`));
  side.append(total);

  const actions = document.createElement("div");
  actions.className = "status-actions";
  Object.entries(statusLabels).forEach(([status, label]) => {
    const button = createText("button", order.status === status ? "active" : "", label);
    button.type = "button";
    button.dataset.status = status;
    button.addEventListener("click", () => changeStatus(order._id || order.id, status, card));
    actions.append(button);
  });
  side.append(actions);
  card.append(main, side);
  return card;
}

function renderOrders() {
  els.list.replaceChildren();
  const filtered = state.filter === "all" ? state.orders : state.orders.filter(order => order.status === state.filter);
  filtered.forEach(order => els.list.append(createOrderCard(order)));
  els.empty.hidden = filtered.length > 0;
  updateSummary();
  refreshIcons();
}

async function loadOrders({ login = false } = {}) {
  els.message.textContent = "";
  els.loginError.textContent = "";
  els.refresh.disabled = true;
  try {
    const result = await apiRequest("GET");
    state.orders = result.orders || [];
    sessionStorage.setItem("huaxia-admin-password", state.password);
    els.loginPanel.hidden = true;
    els.dashboard.hidden = false;
    els.updated.textContent = `最后刷新：${new Intl.DateTimeFormat("zh-CN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date())}`;
    renderOrders();
  } catch (error) {
    if (error.status === 401 || login) {
      sessionStorage.removeItem("huaxia-admin-password");
      state.password = "";
      els.loginPanel.hidden = false;
      els.dashboard.hidden = true;
      els.loginError.textContent = error.message;
      els.password.focus();
    } else {
      els.message.textContent = error.message;
    }
  } finally {
    els.refresh.disabled = false;
  }
}

async function changeStatus(id, status, card) {
  const buttons = card.querySelectorAll(".status-actions button");
  buttons.forEach(button => { button.disabled = true; });
  els.message.textContent = "";
  try {
    await apiRequest("PATCH", { id, status });
    const order = state.orders.find(item => (item._id || item.id) === id);
    if (order) order.status = status;
    renderOrders();
  } catch (error) {
    els.message.textContent = error.message;
    buttons.forEach(button => { button.disabled = false; });
  }
}

els.loginForm.addEventListener("submit", event => {
  event.preventDefault();
  state.password = els.password.value;
  loadOrders({ login: true });
});
els.refresh.addEventListener("click", () => loadOrders());
document.querySelector("#logout").addEventListener("click", () => {
  sessionStorage.removeItem("huaxia-admin-password");
  state.password = "";
  els.password.value = "";
  els.dashboard.hidden = true;
  els.loginPanel.hidden = false;
  els.password.focus();
});
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    state.filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.toggle("active", item === button));
    renderOrders();
  });
});

window.addEventListener("load", refreshIcons);
if (state.password) loadOrders();
