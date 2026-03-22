const checkin = document.getElementById("checkin");
const checkout = document.getElementById("checkout");

checkin.valueAsDate = new Date();

function updateCheckout() {
  if (!checkin.value) return;

  const nights = document.getElementById("nights").value;
  const date = new Date(checkin.value);
  date.setDate(date.getDate() + parseInt(nights));

  checkout.valueAsDate = date;
}

checkin.addEventListener("change", updateCheckout);

// Format currency
function formatCurrency(value) {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
  }).format(value);
}

// Format date
function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString("vi-VN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Generate star rating
function generateStars(count) {
  let stars = "";
  for (let i = 0; i < 5; i++) {
    if (i < count) {
      stars += '<i class="fas fa-star"></i>';
    } else {
      stars += '<i class="fas fa-star" style="opacity: 0.3;"></i>';
    }
  }
  return stars;
}

// Search hotels
async function search() {
  const city = document.getElementById("city").value.trim();
  const checkinDate = document.getElementById("checkin").value;
  const checkoutDate = document.getElementById("checkout").value;
  const guests = document.getElementById("guests").value;
  const nights = document.getElementById("nights").value;

  if (!city) {
    alert("Vui lòng nhập thành phố hoặc tên khách sạn");
    return;
  }

  try {
    // Fetch hotels data
    const response = await fetch("hotels.json");
    const hotels = await response.json();

    // Filter hotels by city
    const filteredHotels = hotels.filter(
      (hotel) =>
        hotel.city.toLowerCase().includes(city.toLowerCase()) ||
        hotel.name.toLowerCase().includes(city.toLowerCase()),
    );

    // Display results
    displayResults(
      filteredHotels,
      city,
      checkinDate,
      checkoutDate,
      guests,
      nights,
    );
  } catch (error) {
    console.error("Error loading hotels:", error);
    alert("Lỗi khi tải dữ liệu khách sạn");
  }
}

// Display search results
function displayResults(
  hotels,
  city,
  checkinDate,
  checkoutDate,
  guests,
  nights,
) {
  const resultsContainer = document.getElementById("results-container");
  const hotelsList = document.getElementById("hotels-list");
  const noResults = document.getElementById("no-results");
  const searchInfo = document.getElementById("search-info");

  // Show results container
  resultsContainer.style.display = "block";

  // Update search info
  const checkinFormatted = formatDate(checkinDate);
  const checkoutFormatted = formatDate(checkoutDate);
  searchInfo.innerHTML = `
        <strong>Địa điểm:</strong> ${city} | 
        <strong>Nhận phòng:</strong> ${checkinFormatted} | 
        <strong>Trả phòng:</strong> ${checkoutFormatted} (${nights} đêm) | 
        <strong>Khách:</strong> ${guests}
        <br>
        <strong>Tìm thấy ${hotels.length} khách sạn</strong>
    `;

  // Clear previous results
  hotelsList.innerHTML = "";

  if (hotels.length === 0) {
    noResults.style.display = "block";
    return;
  }

  noResults.style.display = "none";

  // Display hotels
  hotels.forEach((hotel, index) => {
    const totalPrice = hotel.price * parseInt(nights);
    const hotelCard = document.createElement("div");
    hotelCard.className = "hotel-card";
    hotelCard.innerHTML = `
            <div class="hotel-image">
                <img src="${hotel.image}" alt="${hotel.name}">
                <div class="hotel-badge">${hotel.stars} sao</div>
            </div>
            
            <div class="hotel-content">
                <div class="hotel-header">
                    <div>
                        <h4>${hotel.name}</h4>
                        <p class="hotel-address">
                            <i class="fas fa-map-marker-alt"></i> ${hotel.address}
                        </p>
                    </div>
                </div>

                <div class="hotel-rating">
                    <div class="stars">${generateStars(Math.round(hotel.rating))}</div>
                    <span class="rating-text">${hotel.rating}/5 (${hotel.reviews} đánh giá)</span>
                </div>

                <p class="hotel-description">${hotel.description}</p>

                <div class="amenities">
                    <strong>Tiện nghi:</strong>
                    <div class="amenity-list">
                        ${hotel.amenities.map((a) => `<span class="amenity-tag"><i class="fas fa-check"></i> ${a}</span>`).join("")}
                    </div>
                </div>

                <div class="hotel-footer">
                    <div class="price-section">
                        <div class="price-per-night">
                            <span class="label">Giá/đêm:</span>
                            <span class="price">${formatCurrency(hotel.price)}</span>
                        </div>
                        <div class="total-price">
                            <span class="label">Tổng (${nights} đêm):</span>
                            <span class="total">${formatCurrency(totalPrice)}</span>
                        </div>
                    </div>
                    <button class="btn-book" onclick="bookHotel('${hotel.name}', '${formatDate(checkinDate)}', '${formatDate(checkoutDate)}', '${formatCurrency(totalPrice)}')">
                        <i class="fas fa-check-circle"></i> Đặt Phòng
                    </button>
                </div>
            </div>
        `;
    hotelsList.appendChild(hotelCard);
  });

  // Scroll to results
  resultsContainer.scrollIntoView({ behavior: "smooth" });
}

// Reset search
function resetSearch() {
  document.getElementById("results-container").style.display = "none";
  document.getElementById("city").focus();
}

// Book hotel
function bookHotel(hotelName, checkin, checkout, totalPrice) {
  alert(
    `Bạn đã chọn đặt phòng tại: ${hotelName}\n` +
      `Nhận phòng: ${checkin}\n` +
      `Trả phòng: ${checkout}\n` +
      `Tổng tiền: ${totalPrice}\n\n` +
      `Vui lòng hoàn tất thanh toán để xác nhận đặt phòng.`,
  );
}
