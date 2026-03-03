//control
//https://github.com/nikolozitsalughelashvili/homework13.git
// https://nikolozitsalughelashvili.github.io/homework13/
https: console.log(1);

// ბატონების მუშაობა, ანუ, პანელების გახსნა-დახურვა:
const menuBtn = document.querySelector("#menuBtn");
const todoBtn = document.querySelector("#todoBtn");
const calcBtn = document.querySelector("#calcBtn");

const menuPanel = document.querySelector("#mobile-menu");
const todoPanel = document.querySelector("#todo-panel");
const calcPanel = document.querySelector("#calculator-panel");

const panels = [menuPanel, todoPanel, calcPanel];

menuBtn.addEventListener("click", () => {
  todoPanel.classList.remove("active");
  calcPanel.classList.remove("active");
  menuPanel.classList.toggle("active");
});

todoBtn.addEventListener("click", () => {
  menuPanel.classList.remove("active");
  calcPanel.classList.remove("active");
  todoPanel.classList.toggle("active");
});

calcBtn.addEventListener("click", () => {
  menuPanel.classList.remove("active");
  todoPanel.classList.remove("active");
  calcPanel.classList.toggle("active");
});

/* =======================
   TODO 
======================= */

const todoInput = document.querySelector("#todoInput");
const addTodo = document.querySelector("#addTodo");
const todoList = document.querySelector("#todoList");

addTodo.addEventListener("click", () => {
  const value = todoInput.value;

  if (value === "") return;

  const li = document.createElement("li");
  li.textContent = value;

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "წაშლა";
  deleteBtn.addEventListener("click", () => {
    li.remove();
    //   deleteBtn.addEventListener("click", function () {
    //     this.parentElement.remove();
  });

  li.appendChild(deleteBtn);
  todoList.appendChild(li);

  todoInput.value = "";
});

/* =======================
   CALCULATOR
======================= */

const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const resultdv = document.querySelector("#result");
const operators = document.querySelectorAll(".operator");
operators.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (num1.value === "" || num2.value === "") return;

    const n1 = Number(num1.value);
    const n2 = Number(num2.value);
    const operator = btn.textContent;

    let result;

    if (operator === "+") result = n1 + n2;
    if (operator === "-") result = n1 - n2;
    if (operator === "*") result = n1 * n2;
    if (operator === "/")
      result = n2 == 0 ? "ნულზე გაყოფა არ შეიძლება!" : n1 / n2;

    resultdv.textContent = result;
  });
});
