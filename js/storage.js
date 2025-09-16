

const STORAGE_KEY = "kanbanTasks";

export const Storage = {
  load() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  },
  save(tasks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }
};
