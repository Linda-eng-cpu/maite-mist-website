document.addEventListener("DOMContentLoaded", () => {
  const exploreGrid = document.getElementById("exploreGrid");
  const filterButtons = document.querySelectorAll(".filter-btn");

  if (!exploreGrid || typeof candles === "undefined") return;

  function renderCandles(filter = "all") {
    const filtered =
      filter === "all"
        ? candles
        : candles.filter((candle) => candle.category === filter);

    exploreGrid.innerHTML = filtered
      .map(
        (candle) => `
        <div class="candle-card">
          <img src="${candle.image}" alt="${candle.name} Candle" />
          <div class="candle-info">
            <span class="candle-category">${candle.categoryLabel}</span>
            <h3>${candle.name}</h3>
            <p class="candle-notes">${candle.notes}</p>
            <p class="candle-notes"><strong>Size:</strong> ${candle.size}</p>
            <div class="candle-footer">
              <span class="price">${candle.price}</span>
              <a href="contact.html?scent=${encodeURIComponent(candle.name)}" class="order-btn">Order Now</a>
            </div>
          </div>
        </div>
      `
      )
      .join("");
  }

  renderCandles("all");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderCandles(btn.dataset.filter);
    });
  });
});