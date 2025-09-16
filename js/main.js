// main.js
// Entry point, initializes app

import { Storage } from "./storage.js";
import { renderTasks } from "./render.js";
import { initForm } from "./events.js";
import { initDragAndDrop } from "./dragdrop.js";

let tasks = Storage.load();

function init() {
  renderTasks(tasks);
  initForm(tasks);
  initDragAndDrop(tasks);
}

init();
