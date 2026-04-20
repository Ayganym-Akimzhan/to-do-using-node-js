/*console.log("This is from client");

let data = fetch("http://localhost:9000/todos");

data
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.log(err))
  .finally(() => console.log("this is from final"));
*/

const container = document.querySelector(".cont");
const input = document.getElementById("input");
const addTODO = document.getElementById("add-button");
const modalBig = document.querySelector(".modal-background");
const closeModal = document.getElementById("close-modal");
const modalInput = document.getElementById("modal-input");
const edit_todo_completed = document.getElementById("edit-todo-completed");
const save = document.getElementById("save");

let todoArray = [];

const URL = "http://localhost:9000/todos";

// get todos
async function get_Todos() {
  try {
    const promise = await fetch(URL);
    const data = await promise.json();
    return data;
  } catch (err) {
    return err;
  }
}

// post todo
async function post_Todos() {
  try {
    let options = {
      method: "POST",
      headers: { "Content-type": "application/json" },

      body: JSON.stringify({
        name: input.value,
        completed: false,
      }),
    };
    const promise = await fetch(URL, options);

    const data = await promise.json();
    return data;
  } catch (err) {
    return err;
  }
}

addTODO.addEventListener("click", () => {
  if (input.value != "") {
    post_Todos();
  }
});

// delete todos

async function deleteTodos(todoElem) {
  try {
    const del_url = URL + "/" + todoElem.id;

    const promise = await fetch(del_url, {
      method: "DELETE",
    });
    const data = await promise.json();
    return data;
  } catch (err) {
    return err;
  }
}

//edit todos
async function edit_Todo(todoElem) {
  try {
    let edit_url = URL + "/" + todoElem.id;

    let options = {
      method: "PUT",
      headers: { "Content-type": "application/json" },

      body: JSON.stringify({
        id: todoElem.id,
        name: modalInput.value,
        completed: edit_todo_completed.checked,
      }),
    };
    const res = await fetch(edit_url, options);

    return res;
  } catch (err) {
    return err;
  }
}

function open_modal(todoElem) {
  console.log("From inside the modal ");
  modalInput.value = todoElem.name;
  edit_todo_completed.checked = todoElem.completed;
  modalBig.style.display = "block";
  closeModal.addEventListener("click", () => {
    modalBig.style.display = "none";
  });
  save.addEventListener("click", async () => {
    modalBig.style.display = "none";
    await edit_Todo(todoElem);

    container.innerHTML = ``;
    const todos = await get_Todos();
    display_Todos(todos);
  });
}

// display them
function display_Todos(todoArr) {
  todoArr.forEach((todoElem) => {
    console.log(todoElem);
    /*
    todo.innerHTML = `   <div class="todo">
        <div class="todo-info">
          <input type="checkbox" id="completed" checked />
          <p class="todo-name">Drink water</p>
        </div>
        <div class="todo-button">
          <button class="todo-edit">Edit</button>
          <button class="todo-delete">Delete</button>
        </div>
      </div>`;
    container.appendChild(todo);
    */

    //parent
    let todo = document.createElement("div");
    todo.classList.add("todo");

    // children
    let TodoInfo = document.createElement("div");
    TodoInfo.classList.add("todo-info");

    let todoBtn = document.createElement("form");
    todoBtn.classList.add("todo-button");

    // grand children
    let todoCompleted = document.createElement("input");
    todoCompleted.classList.add("completed");
    todoCompleted.setAttribute("type", "checkbox");
    todoCompleted.checked = todoElem.completed;

    let todoName = document.createElement("p");
    todoName.classList.add("todo-name");
    todoName.innerHTML = todoElem.name;

    let todoEdit = document.createElement("button");
    todoEdit.classList.add("todo-edit");
    todoEdit.innerHTML = "Edit";
    todoEdit.addEventListener("click", (e) => {
      e.preventDefault();
      console.log("Open model");
      open_modal(todoElem);
    });

    let todoDelete = document.createElement("button");
    todoDelete.classList.add("todo-delete");
    todoDelete.innerHTML = "Delete";
    todoDelete.addEventListener("click", async (e) => {
      e.preventDefault();

      await deleteTodos(todoElem);

      container.innerHTML = "";
      const todos = await get_Todos();
      display_Todos(todos);
    });

    TodoInfo.appendChild(todoCompleted);
    TodoInfo.appendChild(todoName);
    todoBtn.appendChild(todoEdit);
    todoBtn.appendChild(todoDelete);

    todo.appendChild(TodoInfo);
    todo.appendChild(todoBtn);

    container.appendChild(todo);
  });
}

get_Todos()
  .then((todoArr) => {
    todoArray = todoArr;
    console.log(todoArray);
    display_Todos(todoArray);
  })
  .catch((err) => console.log(err));
