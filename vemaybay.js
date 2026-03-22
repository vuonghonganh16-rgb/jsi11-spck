async function searchFlight() {
  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const resultBox = document.getElementById("result");

  if (!from || !to) {
    resultBox.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #999;">
                <i class="fas fa-info-circle" style="font-size: 32px; margin-bottom: 16px; display: block;"></i>
                <p>Vui lòng nhập nơi khởi hành và nơi đến</p>
            </div>
        `;
    return;
  }

  resultBox.innerHTML = `
        <div style="text-align: center; padding: 40px;">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Đang tìm kiếm...</span>
            </div>
            <p style="margin-top: 16px; color: #666;">Đang tìm kiếm chuyến bay...</p>
        </div>
    `;

  try {
    const res = await fetch("vemaybay.json");
    const flights = await res.json();

    const found = flights.filter(
      (f) =>
        f.from.toUpperCase() === from.toUpperCase() &&
        f.to.toUpperCase() === to.toUpperCase(),
    );

    if (found.length === 0) {
      resultBox.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <i class="fas fa-plane-slash" style="font-size: 40px; color: #ccc; margin-bottom: 16px; display: block;"></i>
                    <p style="color: #999; font-size: 16px;">Không tìm thấy chuyến bay từ <b>${from}</b> đến <b>${to}</b></p>
                    <p style="color: #bbb; font-size: 13px; margin-top: 12px;">Vui lòng thử tìm kiếm với thành phố khác</p>
                </div>
            `;
      return;
    }

    let html = "";
    found.forEach((f, index) => {
      html += `
                <div class="flight">
                    <div style="display: flex; align-items: center; gap: 12px; flex: 1;">
                        <div style="text-align: center; flex: 1;">
                            <p style="font-size: 12px; color: #999; margin: 0;">Khởi hành</p>
                            <p style="font-size: 18px; font-weight: 700; color: #0084ff; margin: 4px 0;">
                                <i class="fas fa-plane-departure"></i> ${f.time}
                            </p>
                            <p style="font-size: 12px; color: #666; margin: 0;"><b>${f.from}</b></p>
                        </div>
                        <div style="flex: 1; text-align: center;">
                            <p style="font-size: 12px; color: #999; margin: 0;">Thời gian bay</p>
                            <p style="font-size: 13px; color: #666; margin: 4px 0;">2h 10m</p>
                        </div>
                        <div style="text-align: center; flex: 1;">
                            <p style="font-size: 12px; color: #999; margin: 0;">Đến nơi</p>
                            <p style="font-size: 18px; font-weight: 700; color: #0084ff; margin: 4px 0;">
                                <i class="fas fa-plane-arrival"></i> ${f.to}
                            </p>
                        </div>
                    </div>
                    <div style="text-align: right; flex: 0 0 auto;">
                        <p style="color: #999; font-size: 12px; margin: 0 0 8px;">Giá từ</p>
                        <p style="font-size: 20px; font-weight: 700; color: #ff6b00; margin: 0 0 12px;">${f.price.toLocaleString("vi-VN")} VNĐ</p>
                        <button class="flight-btn" onclick="bookFlight('${f.from}', '${f.to}', '${f.time}', ${f.price})">
                            <i class="fas fa-ticket-alt"></i> Đặt vé
                        </button>
                    </div>
                </div>
            `;
    });

    resultBox.innerHTML = html;

    // Thêm CSS cho nút
    if (!document.getElementById("flight-btn-style")) {
      const style = document.createElement("style");
      style.id = "flight-btn-style";
      style.textContent = `
                .flight-btn {
                    background: #0084ff;
                    color: white;
                    border: none;
                    padding: 10px 20px;
                    border-radius: 6px;
                    cursor: pointer;
                    font-weight: 600;
                    font-size: 14px;
                    transition: all 0.3s;
                    gap: 6px;
                    display: flex;
                    align-items: center;
                    white-space: nowrap;
                }
                .flight-btn:hover {
                    background: #0066cc;
                    transform: translateY(-2px);
                    box-shadow: 0 4px 12px rgba(0,132,255,0.3);
                }
            `;
      document.head.appendChild(style);
    }
  } catch (error) {
    resultBox.innerHTML = `
            <div style="text-align: center; padding: 40px; color: #d32f2f;">
                <i class="fas fa-exclamation-circle" style="font-size: 32px; margin-bottom: 16px; display: block;"></i>
                <p>Có lỗi khi tìm kiếm chuyến bay</p>
                <p style="font-size: 13px; color: #999; margin-top: 8px;">Vui lòng thử lại sau</p>
            </div>
        `;
  }
}

function bookFlight(from, to, time, price) {
  alert(
    `🎉 Đã thêm vào giỏ hàng!\n\nChuyến bay:\n${from} → ${to}\nGiờ bay: ${time}\nGiá: ${price.toLocaleString("vi-VN")} VNĐ`,
  );
}
