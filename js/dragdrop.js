import { Storage } from "./storage.js";
import { renderTasks } from "./render.js";

let draggedId = null;

export function initDragAndDrop(tasks) {
  document.addEventListener("dragstart", e => {
    if (e.target.classList.contains("task")) {
      draggedId = e.target.dataset.id; // Store dragged task ID
      e.target.classList.add("dragging");
    }
  });

  document.addEventListener("dragend", e => {
    if (e.target.classList.contains("task")) {
      e.target.classList.remove("dragging");
    }
  });

  document.querySelectorAll(".task-list").forEach(list => {
    list.addEventListener("dragover", e => e.preventDefault());
    list.addEventListener("drop", e => {
      e.preventDefault();
      const newStatus = list.id;
      const task = tasks.find(t => t.id === draggedId);
      if (task) {
        task.status = newStatus; // Update task status after drop
        Storage.save(tasks);
        renderTasks(tasks);
      }
    });
  });
}