import { addTask, removeTask, listTasks } from "./todo.js";

addTask("Study JavaScript");
addTask("Complete assignment");
addTask("Practice modules");

removeTask("Complete assignment");

console.log("Tasks:", listTasks());
