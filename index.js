const express = require("express");
const app = express();
app.use(express.json());
const { v4: uuidv4 } = require("uuid");
const cors = require("cors");

app.use(cors());
console.log(uuidv4());
const todos = [
  {
    id: 1,
    name: "Drink water",
    completed: true,
  },
  {
    id: 2,
    name: "Make your bed",
    completed: false,
  },
  {
    id: 3,
    name: "Have a breakfast",
    completed: true,
  },
];

const port = 9000;
app.listen(port, () => {
  console.log("YEEEEEES it's runningg");
});

// middleware
function custom(req, res, next) {
  console.log("from middleware");
  next();
}
app.use(custom);

app.get("/", (req, res, next) => {
  res.send("To do list home page ");
});

app.get("/todos", (req, res) => {
  res.json(todos);
});

app.get("/todos/:id", (req, res) => {
  let todo = todos.filter((todo) => todo.id == req.params.id);
  res.json(todo);
});

app.post("/todos", (req, res) => {
  let body = req.body;
  console.log(body);
  todos.push({ id: uuidv4(), ...body });
  res.json({ msg: "Add to do ", data: todos });
});

/*
app.put("/todos/:id", (req, res) => {
  let todo = todos.find((todo) => todo.id == req.params.id);
  if (todo) {
    todo.desc = req.body.desc;
    todo.completed = req.body.completed;
    res.json({ msg: "Edit todo", data: todos });
  } else {
    res.json("it does not exist");
  }
});

*/

app.put("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const todo = todos.find((t) => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "Todo not found" });
  }

  todo.name = req.body.name;
  todo.completed = req.body.completed;

  res.json(todo);
});


app.delete("/todos/:id", (req, res) => {
  let index = todos.findIndex((todo) => todo.id == req.params.id);
  todos.splice(index, 1);
  res.json({ msg: "Delete todo", data: todos });
});
