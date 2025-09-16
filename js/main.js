

import { Storage } from "./storage.js";
import { renderTasks } from "./render.js";
import { initForm } from "./events.js";
import { initDragAndDrop } from "./dragdrop.js";

let tasks = Storage.load();

function init() {
  renderTasks(tasks);     //render tasks on page load
  initForm(tasks);            //initialize form event listeners
  initDragAndDrop(tasks);  //initialize drag and drop
}

init();
