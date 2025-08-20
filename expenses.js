fetch("./data.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return response.json();
  })
  .then((data) => {
    const list = document.getElementById("data-list");
    const maxAmount = Math.max(...data.map((item) => item.amount));
    const maxBarHeight = 150;

    data.forEach((item) => {
      const li = document.createElement("li");
      const barHeight = (item.amount / maxAmount) * maxBarHeight;
      const isMax = item.amount === maxAmount;
      li.innerHTML = `
      <div class="daily-expenses" style="position: relative;">
      <div class="day-expenses-tooltip" style="bottom: ${barHeight + 40}px;">
        $${item.amount.toFixed(2)}
      </div>
      <div class="day-bar ${
        isMax ? "highest" : ""
      }" style="height: ${barHeight}px"></div>
      <span class="day-label">${item.day}</span>
    </div>
      `;
      list.appendChild(li);
    });
  })
  .catch((error) => {
    console.error("There was a proble fetching the data:", error);
  });
