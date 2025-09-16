// render.js
// Responsible for rendering tasks in the UI

import { createElement } from "./dom.js";

export function renderTasks(tasks) {
  ["todo", "in-progress", "done"].forEach(status => {
    const column = document.getElementById(status);
    column.innerHTML = "";
    tasks
      .filter(task => task.status === status)
      .forEach(task => column.appendChild(renderTaskCard(task)));
  });
}

function renderTaskCard(task) {
  const card = createElement("div", "task", { draggable: "true", "data-id": task.id });
  card.innerHTML = `
    <strong>${task.title}</strong><br>
    <small>${task.description}</small>
  `;
  return card;
}
