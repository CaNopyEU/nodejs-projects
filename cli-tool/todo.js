#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const chalk = require('chalk');
const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');

// File path for todos storage
const TODOS_FILE = path.join(__dirname, 'todos.json');

// ============================================
// HELPER FUNCTIONS
// ============================================

/**
 * Load todos from file
 * @returns {Array} Array of todo objects
 */
function loadTodos() {
  try {
    const data = fs.readFileSync(TODOS_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    // File doesn't exist or is corrupted - return empty array
    return [];
  }
}

/**
 * Save todos to file
 * @param {Array} todos - Array of todo objects
 */
function saveTodos(todos) {
  try {
    fs.writeFileSync(TODOS_FILE, JSON.stringify(todos, null, 2), 'utf8');
  } catch (error) {
    console.error(chalk.red('❌ Error saving todos:', error.message));
    process.exit(1);
  }
}

// ============================================
// COMMAND IMPLEMENTATIONS
// ============================================

/**
 * Add a new todo
 * @param {string} text - Todo text
 */
function addTodo(text) {
    const todos = loadTodos();
    const newId = todos.length === 0 ? 1: Math.max(...todos.map(t => t.id)) + 1
    const newTodo = { id: newId, text, done: false }
    todos.push(newTodo);
    saveTodos(todos);

    console.log(chalk.green('Successfully added!'));
}

/**
 * List all todos
 */
function listTodos() {
    const todos = loadTodos();
    if (todos.length === 0) {
        console.log(chalk.green('No todos found.'));
    } else {
        todos.forEach(todo => {
            if(todo.done) {
                console.log(chalk.green(`${todo.id}. [x] ${todo.text}`));
            } else {
                console.log(chalk.yellow(`${todo.id}. [ ] ${todo.text}`))
            }
        })
    }
}

/**
 * Mark todo as done
 * @param {number} id - Todo ID (1-indexed)
 */
function markDone(id) {
    const todos = loadTodos();
    const todo = todos.find(t => t.id === id);
    if(!todo) {
        console.log(chalk.red(`Todo with ID ${id} not found.`));
        return
    }
    todo.done = true;
    saveTodos(todos);
    console.log(chalk.green(`Marked done: ${todo.text}`));
}

/**
 * Delete a todo
 * @param {number} id - Todo ID (1-indexed)
 */
function deleteTodo(id) {
    const todos = loadTodos();
    const todo = todos.find(t => t.id === id);
    if(!todo) {
        console.log(chalk.red(`Todo with ID ${id} not found.`));
        return
    }

    const newTodos = todos.filter(t => t.id !== id);
    saveTodos(newTodos)
    console.log(chalk.green('Successfully deleted!'));
}

// ============================================
// CLI SETUP (yargs)
// ============================================

yargs(hideBin(process.argv))
  .command(
    'add <text>',
    'Add a new todo',
    (yargs) => {
      return yargs.positional('text', {
        describe: 'Todo text',
        type: 'string',
      });
    },
    (argv) => {
      addTodo(argv.text);
    }
  )
  .command(
    'list',
    'List all todos',
    () => {},
    () => {
      listTodos();
    }
  )
  .command(
    'done <id>',
    'Mark todo as done',
    (yargs) => {
      return yargs.positional('id', {
        describe: 'Todo ID',
        type: 'number',
      });
    },
    (argv) => {
      markDone(argv.id);
    }
  )
  .command(
    'delete <id>',
    'Delete a todo',
    (yargs) => {
      return yargs.positional('id', {
        describe: 'Todo ID',
        type: 'number',
      });
    },
    (argv) => {
      deleteTodo(argv.id);
    }
  )
  .demandCommand(1, chalk.red('❌ You need at least one command'))
  .help()
  .alias('help', 'h')
  .alias('version', 'v')
  .argv;
