// events.js
// Handles event listeners (form, etc.)

import { Storage } from "./storage.js";
import { renderTasks } from "./render.js";

export function initForm(tasks) {
  const form = document.getElementById("task-form");
  form.addEventListener("submit", e => {
    e.preventDefault();
    const title = document.getElementById("task-title").value.trim();
    const desc = document.getElementById("task-desc").value.trim();

    if (!title || !desc) return;

    const newTask = {
      id: Date.now().toString(),
      title,
      description: desc,
      status: "todo"
    };

    tasks.push(newTask);
    Storage.save(tasks);
    renderTasks(tasks);
    form.reset();
  });
}
