// Lấy id đơn hàng từ URL
const params = new URLSearchParams(window.location.search);
const orderId = params.get("id");

// Lấy danh sách đơn hàng từ localStorage
const orders = JSON.parse(localStorage.getItem("orders")) || [];

// Tìm đơn hàng theo id
const order = orders.find(o => o.id === orderId);

// Hiển thị thông tin đơn hàng
const infoBox = document.getElementById("orderInfo");
const tableBody = document.querySelector("#productTable tbody");

if (order) {
  infoBox.innerHTML = `
    <div><b>Mã đơn:</b> ${order.id}</div>
    <div><b>Khách hàng:</b> ${order.customer}</div>
    <div><b>Ngày đặt:</b> ${order.date}</div>
    <div><b>Tình trạng:</b> ${order.status}</div>
    <div><b>Tổng tiền:</b> ${order.total} đ</div>
  `;
// Hiển thị danh sách sản phẩm
  tableBody.innerHTML = "";
  if (order.products && order.products.length > 0) {
    order.products.forEach(p => {
      const row = `
        <tr>
          <td><img src="${p.image}" class="product-img" /></td>
          <td>${p.name}</td>
          <td>${p.quantity}</td>
          <td>${p.price.toLocaleString()} đ</td>
          <td>${p.detail}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
  } else {
    tableBody.innerHTML = "<tr><td colspan='4'>Không có sản phẩm nào trong đơn này</td></tr>";
  }

} else {
  infoBox.innerHTML = "<p>Không tìm thấy đơn hàng.</p>";
}

// Nút quay lại
document.getElementById("backBtn").addEventListener("click", () => {
  window.history.back();
});
