let input = document.getElementById("todoInput");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("todoList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

showTasks();

addBtn.addEventListener("click", addTask);

function addTask() {

    let task = input.value.trim();

    if (task == "") {
        alert("Enter task");
        return;
    }

    todos.push({
        text: task,
        done: false
    });

    saveData();
    showTasks();

    input.value = "";
}

function showTasks() {

    list.innerHTML = "";

    for (let i = 0; i < todos.length; i++) {

        let li = document.createElement("li");

        li.innerHTML = `
            <input type="checkbox" ${todos[i].done ? "checked" : ""}>
            
            <span class="${todos[i].done ? "completed" : ""}">
                ${todos[i].text}
            </span>

            <button onclick="editTask(${i})">Edit</button>

            <button onclick="deleteTask(${i})">Delete</button>
        `;

        let check = li.querySelector("input");

        check.addEventListener("change", function () {

            todos[i].done = check.checked;

            saveData();
            showTasks();

        });

        list.appendChild(li);
    }
}

function deleteTask(i) {

    todos.splice(i, 1);

    saveData();

    showTasks();
}
function editTask(i) {

    let newTask = prompt("Edit Task", todos[i].text);

    if (newTask != null && newTask.trim() != "") {

        todos[i].text = newTask;

        saveData();

        showTasks();
    }
}

function saveData() {

    localStorage.setItem("todos", JSON.stringify(todos));
}