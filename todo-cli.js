#!/usr/bin/env node

const { Command } = require("commander");
const fs = require("fs");
const chalk = require("chalk");

const program = new Command();
const fileName = "todos.json";

function getTodos() {
  if (!fs.existsSync(fileName)) {
    fs.writeFileSync(fileName, "[]");
  }

  return JSON.parse(fs.readFileSync(fileName, "utf8"));
}

function saveTodos(todos) {
  fs.writeFileSync(fileName, JSON.stringify(todos, null, 2));
}

program
  .name("todo-cli")
  .description("Simple todo CLI app")
  .version("1.0.0");

program
  .command("show")
  .description("Show all todos")
  .action(() => {
    const todos = getTodos();

    console.log(chalk.green("All todos:"));
    console.log(todos);
  });

program
  .command("add")
  .argument("<todoName>", "Todo title")
  .description("Add new todo")
  .action((todoName) => {
    const todos = getTodos();

    const newTodo = {
      id: todos.length ? todos[todos.length - 1].id + 1 : 1,
      title: todoName,
      isDone: false,
    };

    todos.push(newTodo);
    saveTodos(todos);

    console.log(chalk.green("Todo created:"));
    console.log(newTodo);
  });

program
  .command("delete")
  .argument("<todoId>", "Todo id")
  .description("Delete todo by id")
  .action((todoId) => {
    const todos = getTodos();
    const id = Number(todoId);

    const deletedTodo = todos.find((todo) => todo.id === id);

    if (!deletedTodo) {
      console.log(chalk.red("Todo not found"));
      return;
    }

    const updatedTodos = todos.filter((todo) => todo.id !== id);

    saveTodos(updatedTodos);

    console.log(chalk.green("Deleted todo:"));
    console.log(deletedTodo);
  });

program
  .command("update")
  .argument("<todoId>", "Todo id")
  .option("--name <todoName>", "New todo name")
  .option("--done", "Mark todo as done")
  .description("Update todo")
  .action((todoId, options) => {
    const todos = getTodos();
    const id = Number(todoId);

    const todo = todos.find((todo) => todo.id === id);

    if (!todo) {
      console.log(chalk.red("Todo not found"));
      return;
    }

    if (options.name) {
      todo.title = options.name;
    }

    if (options.done) {
      todo.isDone = true;
    }

    saveTodos(todos);

    console.log(chalk.green("Updated todo:"));
    console.log(todo);
  });

program.parse();