console.log("Kanban JS loaded...");

function createCardElement({ id, title, content, priority }) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = String(id);
  card.dataset.priority = priority;
  card.draggable = true;

  card.innerHTML = `
    <button class="delete-btn" type="button" aria-label="Supprimer">×</button>
    <h3>${title}</h3>
    <p>${content}</p>
  `;

  return card;
}

function getNextCardId() {
  const ids = [...document.querySelectorAll(".card")].map((card) =>
    Number(card.dataset.id || 0)
  );
  return ids.length ? Math.max(...ids) + 1 : 1;
}

function enhanceExistingCards() {
  document.querySelectorAll(".card").forEach((card) => {
    card.draggable = true;
    if (!card.querySelector(".delete-btn")) {
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.type = "button";
      deleteBtn.setAttribute("aria-label", "Supprimer");
      deleteBtn.textContent = "×";
      card.prepend(deleteBtn);
    }
  });
}

function setupDragAndDrop() {
  const columns = document.querySelectorAll(".column");
  let draggedCard = null;

  document.querySelectorAll(".card").forEach((card) => {
    card.draggable = true;
  });

  document.addEventListener("dragstart", (event) => {
    if (event.target.closest(".delete-btn")) {
      event.preventDefault();
      return;
    }
    const card = event.target.closest(".card");
    if (!card) return;
    draggedCard = card;
    card.classList.add("dragging");
    event.dataTransfer.effectAllowed = "move";
  });

  document.addEventListener("dragend", (event) => {
    const card = event.target.closest(".card");
    if (!card) return;
    card.classList.remove("dragging");
    columns.forEach((column) => column.classList.remove("drag-over"));
    draggedCard = null;
  });

  columns.forEach((column) => {
    column.addEventListener("dragover", (event) => {
      event.preventDefault();
      column.classList.add("drag-over");
      event.dataTransfer.dropEffect = "move";
    });

    column.addEventListener("dragleave", () => {
      column.classList.remove("drag-over");
    });

    column.addEventListener("drop", (event) => {
      event.preventDefault();
      column.classList.remove("drag-over");
      if (!draggedCard) return;

      column.appendChild(draggedCard);
      draggedCard.dataset.status = column.dataset.status;
    });
  });
}

function setupDeleteCards() {
  document.addEventListener("click", (event) => {
    const deleteBtn = event.target.closest(".delete-btn");
    if (!deleteBtn) return;
    const card = deleteBtn.closest(".card");
    if (card) card.remove();
  });
}

window.addEventListener("DOMContentLoaded", () => {
  const addCardBtn = document.getElementById("addCardBtn");
  const searchInput = document.getElementById("searchInput");
  const sortByPriorityBtn = document.getElementById("sortByPriorityBtn");
  const todoColumn = document.querySelector('.column[data-status="todo"]');

  enhanceExistingCards();
  setupDragAndDrop();
  setupDeleteCards();

  addCardBtn.addEventListener("click", () => {
    const title = prompt("Titre de la carte :");
    if (!title) return;

    const content = prompt("Contenu de la carte :") || "";
    let priority = prompt("Priorité (high / medium / low) :", "medium");
    priority = (priority || "medium").toLowerCase();
    if (!["high", "medium", "low"].includes(priority)) {
      priority = "medium";
    }

    const card = createCardElement({
      id: getNextCardId(),
      title: title.trim(),
      content: content.trim(),
      priority,
    });
    card.dataset.status = "todo";

    todoColumn.appendChild(card);
  });

  searchInput.addEventListener("input", () => {
    const keyword = searchInput.value.trim().toLowerCase();

    document.querySelectorAll(".card").forEach((card) => {
      const title = card.querySelector("h3")?.textContent.toLowerCase() || "";
      const content = card.querySelector("p")?.textContent.toLowerCase() || "";
      const matches = !keyword || title.includes(keyword) || content.includes(keyword);
      card.style.display = matches ? "" : "none";
    });
  });

  sortByPriorityBtn.addEventListener("click", () => {
    const priorityOrder = { high: 1, medium: 2, low: 3 };

    document.querySelectorAll(".column").forEach((column) => {
      const cards = [...column.querySelectorAll(".card")];
      cards.sort((a, b) => {
        const priorityA = priorityOrder[a.dataset.priority] || 99;
        const priorityB = priorityOrder[b.dataset.priority] || 99;
        return priorityA - priorityB;
      });
      cards.forEach((card) => column.appendChild(card));
    });
  });
});
