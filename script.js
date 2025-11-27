const taskInput = document.getElementById("taskInput");
const tasklist = document.getElementById("taskList")

const addBtn = document.getElementById("addBtn")
const selection = document.getElementById("selection")

addBtn.addEventListener("click", addTask)

function addTask() {
    const taskText = taskInput.value;
    if (taskText === "") {
        alert("Task Required! Plz add a Task.")
        return
    };

    const li = document.createElement("li");
    li.className = "flex justify-between items-center bg-gray-100 p-2 rounded-md";

    const span = document.createElement("span");
    span.textContent = taskText;
    span.className = "flex-1 cursor-pointer";
    span.onclick = () => span.classList.toggle("line-through");

    const status = document.createElement("span");
    status.textContent = selection.value;
    status.className = "flex-1 cursor-pointer text-red-500 font-bold";

    if (status.textContent == "completed") {
        status.classList.add("text-green-500")
        status.classList.remove("text-red-500")
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "❌";
    deleteBtn.className = "text-red-500 hover:text-red-700 ml-2";
    deleteBtn.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(status);
    li.appendChild(deleteBtn);

    tasklist.appendChild(li);
    taskInput.value = "";
}