let orders = []; // Toàn bộ dữ liệu

// Hiển thị danh sách đơn hàng
function disOrders(list) {
  const tbody = document.querySelector("#order tbody");
  tbody.innerHTML = "";

  if (list.length === 0) {
    tbody.innerHTML = "<tr><td colspan='6'>Không có đơn hàng nào</td></tr>";
    return;
  }

  for (let o of list) {
    const row = `
      <tr>
        <td>${o.id}</td>
        <td>${o.customer}</td>
        <td>${o.date}</td>
        <td>${o.status}</td>
        <td>${o.total} đ</td>
        <td><a href="Detail.html?id=${o.id}">Xem</a></td>
      </tr>
    `;
    tbody.innerHTML += row;
  }
}

// Đọc từ localStorage
function loadOrders() {
  const data = localStorage.getItem("orders");
  if (!data) {
    console.warn("⚠️ Chưa có dữ liệu đơn hàng trong localStorage!");
    return;
  }

  try {
    orders = JSON.parse(data);
    disOrders(orders);
  } catch (e) {
    console.error("❌ Lỗi khi đọc dữ liệu:", e);
  }
}

// Lọc theo ngày & tình trạng
document.getElementById("search").addEventListener("click", () => {
  const from = document.getElementById("fromDate").value;
  const to = document.getElementById("toDate").value;
  const status = document.getElementById("all").value;

  const result = orders.filter(o => {
    if (status && o.status !== status) return false;
    if (from && o.date < from) return false;
    if (to && o.date > to) return false;
    return true;
  });

  disOrders(result);
});
