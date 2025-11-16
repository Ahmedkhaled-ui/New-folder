document.addEventListener("DOMContentLoaded", () => {
  const tbody = document.querySelector("#data-table tbody");
  const pageSizeSelect = document.getElementById("pageSize");
  const paginationEl = document.getElementById("pagination");
  const filterInput = document.getElementById("filter");
  const resetBtn = document.getElementById("reset");

  const products = [
    "Classic T-Shirt",
    "Hoodie",
    "Cap",
    "Sneakers",
    "Jacket",
    "Bag",
    "Watch",
  ];
  const regions = ["Cairo", "Giza", "Alexandria", "Aswan", "Luxor"];
  const states = ["Shipped", "Pending", "Cancelled", "Returned"];

  const data = [];
  for (let i = 1; i <= 50; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    data.push({
      date: date.toLocaleDateString("ar-EG"),
      product: products[i % products.length],
      qty: (i % 5) + 1,
      price: Math.floor(Math.random() * 500) + 50 + " EGP",
      client: "عميل " + (100 + i),
      region: regions[i % regions.length],
      state: states[i % states.length],
    });
  }

  let currentPage = 1;
  let pageSize = parseInt(pageSizeSelect ? pageSizeSelect.value : 10, 10);

  function renderTable(page = 1, q = "") {
    if (!tbody) return;
    tbody.innerHTML = "";
    const start = (page - 1) * pageSize;
    const filtered = data.filter((d) => {
      if (!q) return true;
      return Object.values(d).join(" ").toLowerCase().includes(q.toLowerCase());
    });
    const pageItems = filtered.slice(start, start + pageSize);

    pageItems.forEach((item) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${item.date}</td>
        <td>${item.product}</td>
        <td>${item.qty}</td>
        <td>${item.price}</td>
        <td>${item.client}</td>
        <td>${item.region}</td>
        <td>${item.state}</td>
      `;
      tr.addEventListener("click", () => {
        document
          .querySelectorAll("tbody tr")
          .forEach((r) => r.classList.remove("active-row"));
        tr.classList.add("active-row");
      });
      tbody.appendChild(tr);
    });

    renderPagination(filtered.length, page);
  }

  function renderPagination(totalItems, page) {
    if (!paginationEl) return;
    paginationEl.innerHTML = "";
    const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

    const prev = document.createElement("button");
    prev.textContent = "السابق";
    prev.className = "page-btn";
    prev.disabled = page === 1;
    prev.addEventListener("click", () => {
      currentPage = Math.max(1, currentPage - 1);
      renderTable(currentPage, filterInput.value);
    });
    paginationEl.appendChild(prev);

    const maxButtons = 7;
    let startPage = Math.max(1, page - Math.floor(maxButtons / 2));
    let endPage = Math.min(totalPages, startPage + maxButtons - 1);
    if (endPage - startPage < maxButtons - 1) {
      startPage = Math.max(1, endPage - maxButtons + 1);
    }

    for (let p = startPage; p <= endPage; p++) {
      const btn = document.createElement("button");
      btn.textContent = p;
      btn.className = "page-btn" + (p === page ? " active" : "");
      if (p === page) btn.classList.add("active");
      btn.addEventListener("click", () => {
        currentPage = p;
        renderTable(currentPage, filterInput.value);
      });
      paginationEl.appendChild(btn);
    }

    const next = document.createElement("button");
    next.textContent = "التالي";
    next.className = "page-btn";
    next.disabled = page === totalPages;
    next.addEventListener("click", () => {
      currentPage = Math.min(totalPages, currentPage + 1);
      renderTable(currentPage, filterInput.value);
    });
    paginationEl.appendChild(next);

    const info = document.createElement("div");
    info.style.margin = "0 8px";
    info.className = "muted";
    info.textContent = `صفحة ${page} من ${totalPages} — إجمالي ${totalItems} صف`;
    paginationEl.appendChild(info);
  }

  if (pageSizeSelect) {
    pageSizeSelect.addEventListener("change", () => {
      pageSize = parseInt(pageSizeSelect.value, 10);
      currentPage = 1;
      renderTable(currentPage, filterInput.value);
    });
  }

  if (filterInput) {
    filterInput.addEventListener("input", () => {
      currentPage = 1;
      renderTable(currentPage, filterInput.value);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      filterInput.value = "";
      renderTable(1, "");
    });
  }

  renderTable(currentPage, "");
});
