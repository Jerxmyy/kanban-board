console.log("Kanban JS loaded...");

function createCardElement({ id, title, content, priority }) {
  const card = document.createElement("div");
  card.className = "card";
  card.dataset.id = String(id);
  card.dataset.priority = priority;

  card.innerHTML = `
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

window.addEventListener("DOMContentLoaded", () => {
  const addCardBtn = document.getElementById("addCardBtn");
  const searchInput = document.getElementById("searchInput");
  const sortByPriorityBtn = document.getElementById("sortByPriorityBtn");
  const todoColumn = document.querySelector('.column[data-status="todo"]');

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

    todoColumn.appendChild(card);
  });

  searchInput.addEventListener("input", () => {
    // ...
  });

  sortByPriorityBtn.addEventListener("click", () => {
    // ...
  });
});
