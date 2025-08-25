import readline from "readline";
import chalk from "chalk";

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

// [{text: 'Task name' , done: false}]
const todos = [];

const showMenu = ()=>{
    console.log("\n" + chalk.blue.bold("=== Task Manager ==="));
    console.log(chalk.green("\n1: Add a task"));
    console.log(chalk.yellow("2: View tasks"));
    console.log(chalk.cyan("3: Mark task as complete"));
    console.log(chalk.magenta("4: Delete a tasks"));
    console.log(chalk.red("5: Exit"));

    rl.question(chalk.cyan("\nChoose an option: "), handleInput);
}

const handleInput = (option)=> {
    switch (option){
        case "1":
            rl.question(chalk.magenta("Enter the task: "), (task)=>{
                todos.push({text: task, done: false});
                console.log(chalk.greenBright("✅ Task added: "), chalk.white(task));
                showMenu();
            });
            break;

        case "2":
            console.log(chalk.yellow.bold("\n📋 Your Tasks:"));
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
                    console.log(chalk.green("🎉 Task marked as done!"));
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
}


showMenu();
