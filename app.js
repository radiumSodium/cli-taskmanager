import readline from "readline";
import chalk from "chalk";

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

const todos = [];

const showMenu = ()=>{
    console.log("\n" + chalk.blue.bold("=== Task Manager ==="));
    console.log(chalk.green("\n1: Add a task"));
    console.log(chalk.yellow("2: View tasks"));
    console.log(chalk.red("3: Exit"));

    rl.question(chalk.cyan("\nChoose an option: "), handleInput);
}

const handleInput = (option)=> {
    if (option === "1"){
        rl.question(chalk.magenta("Enter the task: "), (task)=>{
            todos.push(task);
            console.log(chalk.greenBright("✅ Task added: "), chalk.white(task));
            showMenu();
        })
    } else if (option === "2"){
        console.log(chalk.yellow.bold("\n📋 Your Tasks:"));
        if (todos.length === 0){
            console.log(chalk.gray("No tasks yet."));
        }else{
            todos.forEach((task, index) => {
                console.log(chalk.blue(`${index + 1}.`)+ " " +chalk.white(task));  
            });
        }
        showMenu();
    } else if (option === "3"){
        console.log(chalk.redBright("👋 Goodbye!"));
        rl.close();
    } else {
        console.log(chalk.bgRed.white("Invalid option. Please try again."));
        showMenu();
    }
}


showMenu();
