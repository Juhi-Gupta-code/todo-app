let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        let span = document.createElement("span");
        span.textContent = task;

        span.onclick = function () {
            span.classList.toggle("completed");
        };

        let btn = document.createElement("button");
        btn.textContent = "❌";
        btn.style.marginLeft = "10px";

        btn.onclick = function () {
            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            renderTasks();
        };

        li.appendChild(span);
        li.appendChild(btn);
        list.appendChild(li);
    });

        document.getElementById("count").textContent = tasks.length;
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    let time = new Date().toLocaleString();
    tasks.push(input.value + " (" + time + ")");

    localStorage.setItem("tasks", JSON.stringify(tasks));

    input.value = "";
    renderTasks();
}

function clearTasks() {
    tasks = [];
    localStorage.removeItem("tasks");
    renderTasks();
}

renderTasks();
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});
document.getElementById("searchInput").addEventListener("keyup", function() {
    let search = this.value.toLowerCase();
    let items = document.querySelectorAll("#taskList li");

    items.forEach(li => {
        let text = li.innerText.toLowerCase();
        li.style.display = text.includes(search) ? "flex" : "none";
    });
});