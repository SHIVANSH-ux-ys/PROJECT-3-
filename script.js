let x = document.getElementById("todoInput");
let y = document.getElementById("todoList");
let z = document.getElementById("bt");

z.addEventListener("click", function() {
    let li = document.createElement("li");
    li.textContent = x.value;
    li.onclick = function() {
        li.style.color = "red";
        li.style.textDecoration = "line-through";
    }
    y.appendChild(li);
    x.value = "";
});