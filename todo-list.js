const todoList = [
  {
    name: "make dinner",
    dueDate: "2022-10-23",
  },
  {
    name: "make dinner",
    dueDate: "2023-10-23",
  },
];

let todoListHTML = "";
renderTodoList();

function renderTodoList() {
  todoListHTML = "";
  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const { name, dueDate } = todoObject;
    const html = `
        <div>${name}</div>
        <div>${dueDate}</div> 

        <button onclick ="
        todoList.splice(${i} ,1);
        renderTodoList();
        " class ="delete-button">Delete</button>
    `;
    todoListHTML += html;
  }
  document.querySelector(".js-todo-list").innerHTML = todoListHTML;
}

function addTodo() {
  const inputElement = document.querySelector(".js-name-input");
  const dateInputElement = document.querySelector(".js-due-date-input");

  const dueDate = dateInputElement.value;
  const name = inputElement.value;

  todoList.push({
    name,
    dueDate,
  });
  
  inputElement.value = "";

  renderTodoList();
}
