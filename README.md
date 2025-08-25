# Task Manager CLI 📝

A colorful command-line task manager tool built with Java Script.
| | |
|:-------------------------:|:-------------------------:|
| <img src="img/1.png"> | <img src="img/2.png"> |
| <img src="img/3.png"> | <img src="img/4.png">|


- ✅ Add tasks
- 📋 View task list
- ✏️ Mark tasks as complete
- 🗑️ Delete tasks
- 💾 Persistent storage using a JSON file
- 🎨 Colorful UI using `chalk`
- 🔧 Easy to install globally

---

## Installation

First, clone this repository:

```bash
git clone https://github.com/YOUR_USERNAME/task-manager-cli.git
cd task-manager-cli
```

Install dependencies:
```bash
npm install
```
Make CLI globally available:
```bash
npm link
```
Now run it from anywhere using:
```bash
taskmgr
```

### Usage:
Once installed
```bash
taskmgr
```

### File structure
```
task-manager-cli/
│
├── bin/
│   └── taskmgr.js      # Main CLI entry point
│
├── data/
│   └── tasks.json      # Task storage (auto-generated)
│
├── package.json
├── README.md
└── .gitignore
```

#### Uninstall

```bash
    npm unlink -g
```


#### Licence
MIT © 2025 Sojibul Islam