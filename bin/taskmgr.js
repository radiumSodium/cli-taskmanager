#!/usr/bin/env node
import readline from "readline";
import chalk from "chalk";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Use __dirname in ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Go up to project root and into data/tasks.json
const dataDir = path.join(__dirname, "..", "data");
const taskFile = path.join(dataDir, 'tasks.json');
// const filePath = path.resolve(__dirname, "../data/tasks.json");

if (!fs.existsSync(dataDir)){
    fs.mkdirSync(dataDir, {recursive:true});
}

if (!fs.existsSync(taskFile)){
    fs.writeFileSync(taskFile, JSON.stringify([]), 'utf-8');
}

// if (!fs.existsSync(filePath)) {
//     fs.writeFileSync(filePath, JSON.stringify([]));
// }

// Load tasks from file or return empty array
function loadTasks() {
    try {
        const data = fs.readFileSync(taskFile, "utf-8");
        return JSON.parse(data);
    } catch (err) {
        return []; // If file doesn't exist or is empty
    }
}

// Save tasks to file
function saveTasks(tasks) {
    fs.writeFileSync(taskFile, JSON.stringify(tasks, null, 2), "utf-8");
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let todos = loadTasks();  // Load on start

const showMenu = () => {
    console.log("\n" + chalk.blue.bold("=== Task Manager ==="));
    console.log(chalk.green("1: Add a task"));
    console.log(chalk.yellow("2: View tasks"));
    console.log(chalk.cyan("3: Mark task as completed"));
    console.log(chalk.magenta("4: Delete a task"));
    console.log(chalk.red("5: Exit"));

    rl.question(chalk.cyan("\nChoose an option: "), handleInput);
};

const handleInput = (option) => {
    switch (option) {
        case "1":
            rl.question(chalk.magenta("Enter the task: "), (task) => {
                todos.push({ text: task, done: false });
                saveTasks(todos);  // Save to file
                console.log(chalk.greenBright("✅ Task added: "), chalk.white(task));
                showMenu();
            });
            break;

        case "2":
            console.log(chalk.yellow.bold("\n📋 Your Tasks: "));
            if (todos.length === 0) {
                console.log(chalk.gray("No tasks yet."));
            } else {
                todos.forEach((task, index) => {
                    const status = task.done ? chalk.green("✅ Done") : chalk.red("⏳ Pending");
                    console.log(chalk.blue(`${index + 1}.`) + " " + chalk.white(task.text) + " - " + status);
                });
            }
            showMenu();
            break;

        case "3":
            if (todos.length === 0) {
                console.log(chalk.gray("No tasks to mark."));
                return showMenu();
            }
            rl.question(chalk.cyan("Enter task number to mark as completed: "), (num) => {
                const index = parseInt(num) - 1;
                if (todos[index]) {
                    todos[index].done = true;
                    saveTasks(todos);  // Save after update
                    console.log(chalk.green("✅ Task marked as done!"));
                } else {
                    console.log(chalk.red("❌ Invalid task number."));
                }
                showMenu();
            });
            break;

        case "4":
            if (todos.length === 0) {
                console.log(chalk.gray("No tasks to delete."));
                return showMenu();
            }
            rl.question(chalk.red("Enter task number to delete: "), (num) => {
                const index = parseInt(num) - 1;
                if (todos[index]) {
                    const deleted = todos.splice(index, 1);
                    saveTasks(todos);  // Save after deletion
                    console.log(chalk.redBright("🗑️ Task deleted:"), chalk.white(deleted[0].text));
                } else {
                    console.log(chalk.red("❌ Invalid task number."));
                }
                showMenu();
            });
            break;

        case "5":
            console.log(chalk.redBright("👋 Goodbye!"));
            rl.close();
            break;

        default:
            console.log(chalk.bgRed.white("Invalid option. Please try again."));
            showMenu();
            break;
    }
};

showMenu();