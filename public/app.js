const tasksEl = document.querySelector("#tasks");
const form = document.querySelector("#task-form");
const reloadButton = document.querySelector("#reload");
const signal = document.querySelector("#signal");

async function fetchTasks() {
  const response = await fetch("/tasks");
  const data = await response.json();
  return data.tasks;
}

function renderTasks(tasks) {
  document.querySelector("#total-count").textContent = tasks.length;
  document.querySelector("#todo-count").textContent = tasks.filter((task) => task.status === "todo").length;
  document.querySelector("#done-count").textContent = tasks.filter((task) => task.status === "done").length;

  if (tasks.length === 0) {
    tasksEl.innerHTML = `<p class="empty">タスクはまだありません。小宇宙を燃やして登録してください。</p>`;
    return;
  }

  tasksEl.innerHTML = tasks.map((task) => `
    <article class="task ${task.status === "done" ? "done" : ""}">
      <div>
        <h3>${escapeHtml(task.title)}</h3>
        <div class="meta">
          <span>#${task.id}</span>
          <span>${task.status}</span>
          <span class="${task.priority}">${task.priority}</span>
          <span>${task.dueDate ?? "no due date"}</span>
        </div>
      </div>
      ${
        task.status === "done"
          ? `<button type="button" disabled>完了済み</button>`
          : `<button type="button" data-complete="${task.id}">完了</button>`
      }
    </article>
  `).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

async function refresh() {
  signal.textContent = "API信号を受信中...";
  const tasks = await fetchTasks();
  renderTasks(tasks);
  signal.textContent = "Cosmo synced.";
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);

  await fetch("/tasks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: formData.get("title"),
      priority: formData.get("priority"),
      dueDate: formData.get("dueDate") || null
    })
  });

  form.reset();
  await refresh();
});

tasksEl.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-complete]");
  if (!button) return;

  await fetch(`/tasks/${button.dataset.complete}/complete`, {
    method: "PATCH"
  });

  await refresh();
});

reloadButton.addEventListener("click", refresh);

refresh();
