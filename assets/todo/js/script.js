document.addEventListener("DOMContentLoaded", async () => {
  try {
    await fetchTasks();
  } catch {}
});

// مدیریت منوی کاربری
function toggleMenu() {
  const menu = document.getElementById("userDropdown");
  menu.classList.toggle("active");
}

// بستن منو با کلیک بیرون از آن
window.onclick = function (event) {
  if (!event.target.closest(".user-menu")) {
    const dropdowns = document.getElementsByClassName("dropdown");
    for (let i = 0; i < dropdowns.length; i++) {
      dropdowns[i].classList.remove("active");
    }
  }
};

// مدیریت تودو لیست

async function fetchTasks() {
  try {
    const ul = document.getElementById("taskList");
    ul.innerHTML = "";

    const response = await fetch("/api/tasks");

    if (response.redirected) {
      window.location.href = response.url;
      return;
    }

    const tasks = await response.json();

    tasks.forEach((task) => {
      const li = document.createElement("li");
      li.setAttribute("data-id", task._id);
      li.innerHTML = `
        <span>${task.text}</span>
        <button class="delete-btn" onclick="deleteTask('${task._id}')">✕</button>
      `;
      ul.appendChild(li);
    });
  } catch (error) {
    //console.error("Error fetching tasks:", error);
  }
}

async function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") {
    return;
  }

  try {
    const response = await fetch("/api/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });

    if (response.ok) {
      input.value = "";
      await fetchTasks();
    }
  } catch (error) {
    console.error("Error adding task:", error);
  }
}

async function deleteTask(id) {
  try {
    const response = await fetch(`/api/tasks/${id}`, {
      method: "DELETE",
    });

    if (response.ok) {
      await fetchTasks();
    }
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}

async function resetTasks() {
  try {
    const response = await fetch("/api/tasks", {
      method: "DELETE",
    });
    if (response.ok) {
      await fetchTasks();
    }
  } catch (error) {
    console.error("Error resetting tasks:", error);
  }
}
