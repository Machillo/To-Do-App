const input = document.getElementById('input');
const btn = document.getElementById('btn');
const listPending = document.getElementById('list');
const listProgress = document.getElementById('list-progress');
const listDone = document.getElementById('list-done');

let tasks = [];

//Agregar tarea
function addTask() {
    const text = input.value.trim();

    if (text !== "") {
        const newTask = {
            texto: text,
            estado: "pending"
        };
        tasks.push(newTask);
        input.value = "";
        renderTasks();
    }
}

//Cambiar estado
function toggleTaskStatus(index) {
    const task = tasks[index];

    if (task.estado === "pending") {
        task.estado = "progress";
    } else if (task.estado === "progress") {
        task.estado = "done";
    }
    renderTasks();
}

//Recorrer Array
function renderTasks() {
    listPending.innerHTML = "";
    listProgress.innerHTML = "";
    listDone.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement('li');

        const checkbox = document.createElement('input');
        checkbox.type = "checkbox";
        checkbox.checked = task.estado === "done";
        checkbox.onclick = () => toggleTaskStatus(index);

        const span = document.createElement('span');
        span.textContent = task.texto;
        span.style.marginLeft = "10px";

        li.appendChild(checkbox);
        li.appendChild(span);

        if (task.estado === "pending") {
            listPending.appendChild(li);
        } else if (task.estado === "progress") {
            listProgress.appendChild(li);
        } else if (task.estado === "done") {
            listDone.appendChild(li);
        }
    });
}

btn.addEventListener('click', addTask);

input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});